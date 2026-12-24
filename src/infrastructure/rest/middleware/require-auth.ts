import type { NextFunction, Request, Response } from "express";
import type { AuthenticatedUser } from "../../../application/ports/in/authenticated-user";
import type { TokenService } from "../../../application/ports/out/token-service";

export function requireAuth(tokenService: TokenService) {
	return async (
		req: Request,
		res: Response,
		next: NextFunction,
	): Promise<void> => {
		const header = req.headers.authorization;

		if (!header?.startsWith("Bearer ")) {
			res.status(401).json({ error: "No autorizado" });
			return;
		}

		const token = header.slice(7).trim();

		if (!token) {
			res.status(401).json({ error: "No autorizado" });
			return;
		}

		try {
			const { userId } = await tokenService.verify(token);
			res.locals.user = { userId } satisfies AuthenticatedUser;
		} catch {
			res.status(401).json({ error: "Token inválito o expirado" });
			return;
		}

		next();
	};
}
