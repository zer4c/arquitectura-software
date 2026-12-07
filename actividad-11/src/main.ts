import { UserService } from './domain/service';
import { InMemoryUserRepository } from './infrastructure/repository';
import { UserController } from './presentation/controller';

const repository = new InMemoryUserRepository();
const service = new UserService(repository);
const controller = new UserController(service);

console.log(controller.createUser('  Pablo  '));
console.log(controller.createUser('   '));
console.log(controller.listUsers());
console.log(controller.removeUser('  Pablo  '));
console.log(controller.listUsers());
