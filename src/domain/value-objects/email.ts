import { InvalidEmailError } from "../errors/validation-errors";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalize(raw: string) {
  return raw.trim().toLowerCase();
}

export class Email {

  private constructor(private readonly normalized: string) { }

  static create(input: string): Email {

    const normalized = normalize(input);

    if (!EMAIL_RE.test(normalized)) {
      throw new InvalidEmailError();
    }

    return new Email(normalized);

  }

  static restore(raw: string): Email{
    const normalized = normalize(raw);
    return new Email(normalized);
  }

  get value(): string {
    return this.normalized;
  }


  equals(other: Email): boolean{
    return this.normalized === other.normalized;
  }

}
