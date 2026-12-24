import type { NextFunction, Request, Response } from "express";
import { ZodError, z } from "zod";
import { DomainError } from "../../../domain/errors/base/domain-error";
import { statusFor } from "../error-status";

export function errorHandler(
	err: unknown,
	_req: Request,
	res: Response,
	_next: NextFunction,
): void {
	if (err instanceof DomainError) {
		res.status(statusFor(err.code)).json({ error: err.message });
		return;
	}

	if (err instanceof ZodError) {
		res.status(400).json({
			error: "Datos inválidos",
			fields: z.flattenError(err).fieldErrors,
		});
		return;
	}

	if (err instanceof SyntaxError && "status" in err && err.status === 400) {
		res.status(400).json({ error: "JSON inválido" });
		return;
	}

	console.error(err);
	res.status(500).json({ error: "Error interno" });
}
