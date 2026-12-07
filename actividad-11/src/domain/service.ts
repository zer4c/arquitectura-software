import type { UserRepository } from './user-repository';
import type { User } from './user';

export class UserService {
  private nextId = 1;

  constructor(private readonly repository: UserRepository) {}

  createUser(name: string): User | undefined {
    if (this.repository.findByName(name)) {
      return undefined;
    }

    const user = { id: this.nextId, name };
    this.repository.save(user);
    this.nextId += 1;
    return user;
  }

  listUsers(): User[] {
    return this.repository.findAll();
  }

  removeUser(name: string): User | undefined {
    const user = this.repository.findByName(name);
    if (user) {
      this.repository.removeByName(name);
    }
    return user;
  }
}
