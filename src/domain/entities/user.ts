import type { Email } from "../value-objects/email";
import type { PasswordHash } from "../value-objects/password-hash";

export interface UserProps {
	id: number | null;
	email: Email;
	passwordHash: PasswordHash;
	createdAt: Date;
}

export type PersistedUserProps = Omit<UserProps, "id"> & {
	id: number;
};

export class User {
	private constructor(private readonly props: UserProps) {}

	static register(input: { email: Email; passwordHash: PasswordHash }): User {
		const user: UserProps = {
			id: null,
			email: input.email,
			passwordHash: input.passwordHash,
			createdAt: new Date(),
		};

		return new User(user);
	}

	static fromPersistence(props: PersistedUserProps): User {
		return new User(props);
	}

	get id(): number | null {
		return this.props.id;
	}
	get email(): Email {
		return this.props.email;
	}
	get passwordHash(): PasswordHash {
		return this.props.passwordHash;
	}
	get createdAt(): Date {
		return this.props.createdAt;
	}
}
