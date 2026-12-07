import { DomainError } from "./base/domain-error";

export class TaskNotFoundError extends DomainError {
	override readonly code = "NOT_FOUND" as const;

	constructor() {
		super("Tarea no encontrada");
	}
}
