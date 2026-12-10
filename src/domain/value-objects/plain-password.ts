import { InvalidPasswordError } from "../errors/validation-errors";

export class PlainPassword {

  static readonly MIN_LENGTH = 8;
  static readonly MAX_BYTES = 72;

  private constructor(private readonly plainPassword: string) {}

  static of(input: string): PlainPassword {

    if (input.length === 0) {
      throw new InvalidPasswordError(`La contraseña es obligatoria`);
    }

    return new PlainPassword(input);
  }

  static ofNew(input: string): PlainPassword {

    const bytes = new TextEncoder().encode(input).length;

    if (input.length < PlainPassword.MIN_LENGTH) {
      throw new InvalidPasswordError(`La contraseña no puede tener menos de ${PlainPassword.MIN_LENGTH} caracteres`);
    }

    if (bytes > PlainPassword.MAX_BYTES) {
      throw new InvalidPasswordError(`La contraseña no puede exceder los ${PlainPassword.MAX_BYTES} bytes`);
    }

    return new PlainPassword(input);
  }

  reveal(): string {
    return this.plainPassword;
  }

  toString(): string {
    return "[REDACTED]";
  }

  toJSON(): string {
    return "[REDACTED]";
  }
}
