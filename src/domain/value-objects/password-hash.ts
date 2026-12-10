export class PasswordHash {

  private constructor(private readonly hashPassword: string) {}

  static restore(input: string): PasswordHash {

    if (input.length === 0) {
      throw new Error(`La contraseña hasheada no puede estar vacía`);
    }

    return new PasswordHash(input);
  }

  get value(): string {
    return this.hashPassword;
  }

}
