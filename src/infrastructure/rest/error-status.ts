import type { DomainErrorCode } from "../../domain/errors/base/domain-error";

const STATUS_BY_CODE: Record<DomainErrorCode, number> = {
	VALIDATION: 400,
	UNAUTHORIZED: 401,
	NOT_FOUND: 404,
	CONFLICT: 409,
	INTERNAL: 500,
};

export function statusFor(code: DomainErrorCode): number {
	return STATUS_BY_CODE[code];
}
