import type { User } from "../../../domain/entities/user";
import { UserNotFoundError } from "../../../domain/errors/user-errors";
import type {
	GetCurrentUserInput,
	GetCurrentUserUseCase,
} from "../../ports/in/user/get-current-user";
import type { UserRepository } from "../../ports/out/user-repository";

export class GetCurrentUser implements GetCurrentUserUseCase {
	constructor(private readonly userRepository: UserRepository) {}

	async execute(input: GetCurrentUserInput): Promise<User> {
		const currentUser = await this.userRepository.findById(input.user.userId);

		if (!currentUser) throw new UserNotFoundError();

		return currentUser;
	}
}
