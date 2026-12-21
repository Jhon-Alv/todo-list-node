import type { User } from "../../../domain/entities/user";

export interface UserResponse {
	id: number;
	email: string;
	createdAt: string;
}

export function toUserResponse(user: User): UserResponse {
	if (user.id === null) {
		throw new Error("No se puede presentar un usuario sin id");
	}

	return {
		id: user.id,
		email: user.email.value,
		createdAt: user.createdAt.toISOString(),
	};
}
