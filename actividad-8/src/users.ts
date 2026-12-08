import { validateName } from './validation';

export interface User {
  readonly id: number;
  readonly name: string;
}

export interface Response<T> {
  ok: boolean;
  message: string;
  data: T | null;
}

export interface UserOperations {
  createUser(name: string): Response<User>;
  listUsers(): Response<User[]>;
  removeUser(name: string): Response<User>;
}

export class Users implements UserOperations {
  private readonly users: User[] = [];
  private nextId = 1;

  createUser(input: unknown): Response<User> {
    const name = validateName(input);
    if ('error' in name) {
      return { ok: false, message: name.error, data: null };
    }
    if (this.users.some((user) => user.name === name.value)) {
      return { ok: false, message: 'Name already exists', data: null };
    }

    const user = { id: this.nextId, name: name.value };
    this.users.push(user);
    this.nextId += 1;
    return { ok: true, message: 'User created', data: { ...user } };
  }

  listUsers(): Response<User[]> {
    const users = this.users.map((user) => ({ ...user }));
    return { ok: true, message: 'Users listed', data: users };
  }

  removeUser(input: unknown): Response<User> {
    const name = validateName(input);
    if ('error' in name) {
      return { ok: false, message: name.error, data: null };
    }

    const index = this.users.findIndex((user) => user.name === name.value);
    if (index < 0) {
      return { ok: false, message: 'User not found', data: null };
    }

    const [user] = this.users.splice(index, 1);
    return { ok: true, message: 'User removed', data: user };
  }
}
