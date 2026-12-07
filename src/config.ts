function required(name: string): string {
	const value = process.env[name]?.trim();
	if (!value) {
		throw new Error(`Falta la variable de entorno ${name}`);
	}
	return value;
}

function toPort(value: string | undefined): number {
	const port = Number(value ?? 3000);
	if (!Number.isInteger(port) || port < 1 || port > 65535) {
		throw new Error(`PORT inválido: ${value}`);
	}
	return port;
}

const jwtSecret = required("JWT_SECRET");
if (jwtSecret.length < 32) {
	throw new Error("JWT_SECRET debe tener al menos 32 caracteres");
}

export const config = {
	databaseUrl: required("DATABASE_URL"),
	port: toPort(process.env.PORT),
	corsOrigins: (process.env.CORS_ORIGIN ?? "")
		.split(",")
		.map((origin) => origin.trim())
		.filter(Boolean),
	jwtSecret,
} as const;
