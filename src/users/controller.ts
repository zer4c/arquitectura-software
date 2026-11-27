import type { User } from './repository';
import { ResponseBuilder } from './response-builder';
import type { Response } from './response-builder';
import type { UserService } from './service';
import { ValidateName } from './validation';

export class UserController {
  constructor(private readonly service: UserService) {}

  @ValidateName
  createUser(name: string): Response<User> {
    const user = this.service.createUser(name);
    if (!user) {
      return ResponseBuilder.builder<User>().message('Name already exists').build();
    }
    return ResponseBuilder.builder<User>()
      .ok(true)
      .message('User created')
      .data(user)
      .build();
  }

  listUsers(): Response<User[]> {
    return ResponseBuilder.builder<User[]>()
      .ok(true)
      .message('Users listed')
      .data(this.service.listUsers())
      .build();
  }

  @ValidateName
  removeUser(name: string): Response<User> {
    const user = this.service.removeUser(name);
    if (!user) {
      return ResponseBuilder.builder<User>().message('User not found').build();
    }
    return ResponseBuilder.builder<User>()
      .ok(true)
      .message('User removed')
      .data(user)
      .build();
  }
}
