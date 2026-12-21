import { InvalidCredentialsError } from "../../../domain/errors/user-errors";
import { Email } from "../../../domain/value-objects/email";
import { PlainPassword } from "../../../domain/value-objects/plain-password";
import type {
	LoginUserInput,
	LoginUserResult,
	LoginUserUseCase,
} from "../../ports/in/user/login-user";
import type { PasswordHasher } from "../../ports/out/password-hasher";
import type { TokenService } from "../../ports/out/token-service";
import type { UserRepository } from "../../ports/out/user-repository";

export class LoginUser implements LoginUserUseCase {
	constructor(
		private readonly userRepository: UserRepository,
		private readonly passwordHasher: PasswordHasher,
		private readonly tokenService: TokenService,
	) {}

	async execute(input: LoginUserInput): Promise<LoginUserResult> {
		const user = await this.userRepository.findByEmail(
			Email.create(input.email),
		);

		if (!user) throw new InvalidCredentialsError();

		if (user.id === null) throw new Error("El usuario no cuenta con ID");

		const isValid = await this.passwordHasher.verify(
			PlainPassword.of(input.password),
			user.passwordHash,
		);

		if (!isValid) throw new InvalidCredentialsError();

		const token = await this.tokenService.sign({
			email: user.email.value,
			userId: user.id,
		});

		return {
			user,
			token,
		};
	}
}
