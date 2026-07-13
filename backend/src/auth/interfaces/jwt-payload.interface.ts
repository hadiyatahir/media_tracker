export type AuthType = 'user' | 'guest';

export class JwtPayload {
  sub: string;
  email?: string;
  type: AuthType;
}
