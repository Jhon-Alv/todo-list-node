import { User } from "../../domain/entities/user";
import { Email } from "../../domain/value-objects/email";
import { PasswordHash } from "../../domain/value-objects/password-hash";
import type { User as UserPrisma } from "../../generated/prisma/client";

export function toDomain(entity: UserPrisma): User {
	return User.fromPersistence({
		id: entity.id,
		email: Email.restore(entity.email),
		passwordHash: PasswordHash.restore(entity.passwordHash),
		createdAt: entity.createdAt,
	});
}

export function toPersistence(user: User) {
	return {
		email: user.email.value,
		passwordHash: user.passwordHash.value,
	};
}
