import type { User } from './user';

export interface UserRepository {
  save(user: User): void;
  findAll(): User[];
  findByName(name: string): User | undefined;
  removeByName(name: string): void;
}
