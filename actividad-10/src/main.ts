import { Users } from './users';
import type { UserOperations } from './users';

function runDemo(users: UserOperations): void {
  console.log(users.createUser('  Pablo  '));
  console.log(users.createUser('   '));
  console.log(users.listUsers());
  console.log(users.removeUser('  Pablo  '));
  console.log(users.listUsers());
}

runDemo(new Users());
