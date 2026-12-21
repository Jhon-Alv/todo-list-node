import { User } from "../../../domain/entities/user";
import { EmailAlreadyInUseError } from "../../../domain/errors/user-errors";
import { Email } from "../../../domain/value-objects/email";
import { PlainPassword } from "../../../domain/value-objects/plain-password";
import type {
	RegisterUserInput,
	RegisterUserResult,
	RegisterUserUseCase,
} from "../../ports/in/user/register-user";
import type { PasswordHasher } from "../../ports/out/password-hasher";
import type { TokenService } from "../../ports/out/token-service";
import type { UserRepository } from "../../ports/out/user-repository";

export class RegisterUser implements RegisterUserUseCase {
	constructor(
		private readonly userRepository: UserRepository,
		private readonly passwordHasher: PasswordHasher,
		private readonly tokenService: TokenService,
	) {}

	async execute(input: RegisterUserInput): Promise<RegisterUserResult> {
		const email = Email.create(input.email);
		const plainPassword = PlainPassword.ofNew(input.password);

		const isDuplicated = await this.userRepository.findByEmail(email);

		if (isDuplicated) {
			throw new EmailAlreadyInUseError();
		}

		const passwordHash = await this.passwordHasher.hash(plainPassword);

		const user = User.register({
			email,
			passwordHash,
		});

		const registered = await this.userRepository.create(user);

		if (registered.id === null)
			throw new Error("El repositorio no asignó un id");

		const token = await this.tokenService.sign({
			email: registered.email.value,
			userId: registered.id,
		});

		return {
			user: registered,
			token,
		};
	}
}
