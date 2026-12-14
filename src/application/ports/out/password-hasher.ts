import type { PasswordHash } from "../../../domain/value-objects/password-hash";
import type { PlainPassword } from "../../../domain/value-objects/plain-password";

export interface PasswordHasher {
	hash(plainPassword: PlainPassword): Promise<PasswordHash>;

	verify(
		plainPassword: PlainPassword,
		passwordHash: PasswordHash,
	): Promise<boolean>;
}
