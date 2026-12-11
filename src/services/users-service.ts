import { eq } from "drizzle-orm";
import { db } from "../db";
import { users } from "../db/schema";

export class EmailAlreadyExistsError extends Error {
  constructor() {
    super("Email sudah terdaftar");
    this.name = "EmailAlreadyExistsError";
  }
}

export interface RegisterUserInput {
  name: string;
  email: string;
  password: string;
}

const isDuplicateEntryError = (error: unknown): boolean => {
  if (typeof error !== "object" || error === null) return false;
  const err = error as { code?: string; errno?: number; cause?: unknown };
  if (err.code === "ER_DUP_ENTRY" || err.errno === 1062) return true;
  if (err.cause) return isDuplicateEntryError(err.cause);
  return false;
};

/**
 * Registers a new user with a bcrypt-hashed password and enforces email uniqueness.
 */
export async function registerUser(input: RegisterUserInput): Promise<void> {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();

  const existing = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (existing.length > 0) {
    throw new EmailAlreadyExistsError();
  }

  const passwordHash = await Bun.password.hash(input.password, {
    algorithm: "bcrypt",
    cost: 10,
  });

  try {
    await db.insert(users).values({
      name,
      email,
      password: passwordHash,
    });
  } catch (error) {
    if (isDuplicateEntryError(error)) {
      throw new EmailAlreadyExistsError();
    }
    throw error;
  }
}
