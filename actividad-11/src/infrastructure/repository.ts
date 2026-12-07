import type { UserRepository } from '../domain/user-repository';
import type { User } from '../domain/user';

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
