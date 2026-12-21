import { DomainError } from "./base/domain-error";

export class EmailAlreadyInUseError extends DomainError {
	override readonly code = "CONFLICT" as const;

	constructor() {
		super("El email ya está registrado");
	}
}

export class InvalidCredentialsError extends DomainError {
	override readonly code = "UNAUTHORIZED" as const;

	constructor() {
		super("Credenciales inválidas");
	}
}

export class UserNotFoundError extends DomainError {
	override readonly code = "NOT_FOUND";
	constructor() {
		super("Usuario no encontrado");
	}
}
