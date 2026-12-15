import type { UserRepository } from "../../application/ports/out/user-repository";
import type { User } from "../../domain/entities/user";
import { EmailAlreadyInUseError } from "../../domain/errors/user-errors";
import type { Email } from "../../domain/value-objects/email";
import { Prisma, type PrismaClient } from "../../generated/prisma/client";
import { toDomain, toPersistence } from "../mappers/user-mapper";

export class UserRepositoryAdapter implements UserRepository {
	constructor(private readonly prisma: PrismaClient) {}

	async create(user: User): Promise<User> {
		try {
			const entity = await this.prisma.user.create({
				data: toPersistence(user),
			});

			return toDomain(entity);
		} catch (err) {
			if (
				err instanceof Prisma.PrismaClientKnownRequestError &&
				err.code === "P2002"
			) {
				throw new EmailAlreadyInUseError();
			}

			throw err;
		}
	}

	async findByEmail(email: Email): Promise<User | null> {
		const entity = await this.prisma.user.findUnique({
			where: { email: email.value },
		});

		return entity ? toDomain(entity) : null;
	}

	async findById(id: number): Promise<User | null> {
		const entity = await this.prisma.user.findUnique({
			where: { id },
		});

		return entity ? toDomain(entity) : null;
	}
}
