import { UserController } from './users/controller';
import { InMemoryUserRepository } from './users/repository';
import { UserService } from './users/service';

const repository = new InMemoryUserRepository();
const service = new UserService(repository);
const controller = new UserController(service);

console.log(controller.createUser('  Pablo  '));
console.log(controller.createUser('   '));
console.log(controller.listUsers());
console.log(controller.removeUser('  Pablo  '));
console.log(controller.listUsers());
