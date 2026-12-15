import * as jwt from "jsonwebtoken";
import type { TokenService } from "../../application/ports/out/token-service";

export class JwtTokenService implements TokenService {
	constructor(private readonly jwtSecret: string) {}

	async sign(payload: { userId: number; email: string }): Promise<string> {
		const token = jwt.sign(payload, this.jwtSecret, {
			algorithm: "HS256",
			expiresIn: "1h",
		});

		return token;
	}

	async verify(token: string): Promise<{ userId: number }> {
		const payload = jwt.verify(token, this.jwtSecret, {
			algorithms: ["HS256"],
		});

		if (typeof payload === "string" || typeof payload.userId !== "number") {
			throw new Error("Token invalido");
		}

		if (!Number.isInteger(payload.userId) || payload.userId <= 0) {
			throw new Error("Token inválido");
		}

		return { userId: payload.userId };
	}
}
