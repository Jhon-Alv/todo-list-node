import { DomainError } from "./base/domain-error";

export class InvalidEmailError extends DomainError {
	override readonly code = "VALIDATION" as const;

	constructor(message = "Email inválido") {
		super(message);
	}
}

export class InvalidTaskTitleError extends DomainError {
	override readonly code = "VALIDATION" as const;

	constructor(message = "Título inválido") {
		super(message);
	}
}

export class InvalidPasswordError extends DomainError {
	override readonly code = "VALIDATION" as const;

	constructor(message = "Contraseña inválida") {
		super(message);
	}
}
