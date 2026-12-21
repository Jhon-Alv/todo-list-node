import type { User } from "../../../../domain/entities/user";

export interface LoginUserInput {
	email: string;
	password: string;
}

export interface LoginUserResult {
	user: User;
	token: string;
}

export interface LoginUserUseCase {
	execute(input: LoginUserInput): Promise<LoginUserResult>;
}
