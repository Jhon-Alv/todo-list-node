import * as bcrypt from "bcrypt";
import type { PasswordHasher } from "../../application/ports/out/password-hasher";
import { PasswordHash } from "../../domain/value-objects/password-hash";
import type { PlainPassword } from "../../domain/value-objects/plain-password";

export class BcryptPasswordHasher implements PasswordHasher {
	async hash(plainPassword: PlainPassword): Promise<PasswordHash> {
		const passwordHash = await bcrypt.hash(plainPassword.reveal(), 12);

		return PasswordHash.restore(passwordHash);
	}

	verify(
		plainPassword: PlainPassword,
		passwordHash: PasswordHash,
	): Promise<boolean> {
		return bcrypt.compare(plainPassword.reveal(), passwordHash.value);
	}
}
