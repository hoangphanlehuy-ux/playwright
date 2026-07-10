import { randomId } from '../../utils/crypto-utils';

export interface User {
  username: string;
  password: string;
}

export class UserFactory {
  private user: User = { username: '', password: '' };

  withUsername(name: string): this {
    this.user.username = name;
    return this;
  }

  withPassword(pw: string): this {
    this.user.password = pw;
    return this;
  }

  random(): this {
    this.user.username = `user_${randomId(4)}`;
    this.user.password = `pw_${randomId(6)}`;
    return this;
  }

  build(): User {
    return { ...this.user };
  }
}
