import { z } from "zod";

export const CreateTaskBodySchema = z.object({
	title: z.string().trim().min(1, "El título es obligatorio").max(200),
	description: z.string().trim().max(2000).nullable().optional(),
});

export type CreateTaskBody = z.infer<typeof CreateTaskBodySchema>;

export const UpdateTaskBodySchema = z
	.object({
		title: z.string().trim().min(1).max(200).optional(),
		description: z.string().trim().max(2000).nullable().optional(),
		completed: z.boolean().optional(),
	})
	.refine((data) => Object.keys(data).length > 0, {
		message: "Debe enviar al menos un campo",
	});

export type UpdateTaskBody = z.infer<typeof UpdateTaskBodySchema>;

export const ListTasksQuerySchema = z.object({
	completed: z
		.enum(["true", "false"])
		.transform((value) => value === "true")
		.optional(),
});

export type ListTasksQuery = z.infer<typeof ListTasksQuerySchema>;

export const TaskIdParamsSchema = z.object({
	id: z.coerce.number().int().positive(),
});

export type TaskIdParams = z.infer<typeof TaskIdParamsSchema>;
