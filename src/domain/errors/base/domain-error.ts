export type DomainErrorCode =
	| "VALIDATION"
	| "UNAUTHORIZED"
	| "NOT_FOUND"
	| "CONFLICT"
	| "INTERNAL";

export abstract class DomainError extends Error {
	abstract readonly code: DomainErrorCode;

	constructor(message: string) {
		super(message);
		this.name = new.target.name;
	}
}
