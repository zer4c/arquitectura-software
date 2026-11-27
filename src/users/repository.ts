export interface User {
  readonly id: number;
  readonly name: string;
}

export interface UserRepository {
  save(user: User): void;
  findAll(): User[];
  findByName(name: string): User | undefined;
  removeByName(name: string): void;
}

export class InMemoryUserRepository implements UserRepository {
  private readonly users: User[] = [];

  save(user: User): void {
    this.users.push({ ...user });
  }

  findAll(): User[] {
    return this.users.map((user) => ({ ...user }));
  }

  findByName(name: string): User | undefined {
    const user = this.users.find((user) => user.name === name);
    return user && { ...user };
  }

  removeByName(name: string): void {
    const index = this.users.findIndex((user) => user.name === name);
    if (index >= 0) {
      this.users.splice(index, 1);
    }
  }
}
