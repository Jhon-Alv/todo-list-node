import type { User } from "../../../domain/entities/user";
import type { Email } from "../../../domain/value-objects/email";

export interface UserRepository {

  create(user: User): Promise<User>;

  findByEmail(email: Email): Promise<User | null>

  findById(id: number): Promise<User | null>

}
