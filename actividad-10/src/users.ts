import { ResponseBuilder } from './response-builder';
import type { Response } from './response-builder';
import { ValidateName } from './validation';

export interface User {
  readonly id: number;
  readonly name: string;
}

export interface UserOperations {
  createUser(name: string): Response<User>;
  listUsers(): Response<User[]>;
  removeUser(name: string): Response<User>;
}

export class Users implements UserOperations {
  private readonly users: User[] = [];
  private nextId = 1;

  @ValidateName
  createUser(name: string): Response<User> {
    if (this.users.some((user) => user.name === name)) {
      return ResponseBuilder.builder<User>().message('Name already exists').build();
    }

    const user = { id: this.nextId, name };
    this.users.push(user);
    this.nextId += 1;
    return ResponseBuilder.builder<User>()
      .ok(true)
      .message('User created')
      .data({ ...user })
      .build();
  }

  listUsers(): Response<User[]> {
    return ResponseBuilder.builder<User[]>()
      .ok(true)
      .message('Users listed')
      .data(this.users.map((user) => ({ ...user })))
      .build();
  }

  @ValidateName
  removeUser(name: string): Response<User> {
    const index = this.users.findIndex((user) => user.name === name);
    if (index < 0) {
      return ResponseBuilder.builder<User>().message('User not found').build();
    }

    const [user] = this.users.splice(index, 1);
    return ResponseBuilder.builder<User>().ok(true).message('User removed').data(user).build();
  }
}
