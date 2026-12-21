import { z } from "zod";

export const RegisterBodySchema = z.object({
	email: z.email("Email inválido"),
	password: z
		.string()
		.min(8, "La contraseña debe tener al menos 8 caracteres")
		.refine((value) => new TextEncoder().encode(value).length <= 72, {
			message: "La contraseña no puede superar 72 bytes",
		}),
});

export type RegisterBody = z.infer<typeof RegisterBodySchema>;

export const LoginBodySchema = z.object({
	email: z.email("Email inválido"),
	password: z.string().min(1, "La contraseña es obligatoria"),
});

export type LoginBody = z.infer<typeof LoginBodySchema>;
