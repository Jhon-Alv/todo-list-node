export interface TokenService {

  sign(payload: { userId: number; email: string }): Promise<string>;

  verify(token: string): Promise<{ userId: number }>;

}
