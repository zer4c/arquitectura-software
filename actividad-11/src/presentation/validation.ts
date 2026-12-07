import { ResponseBuilder } from './response-builder';
import type { Response } from './response-builder';

type NameHandler<T> = (name: string) => Response<T>;

function trimName<T>(input: unknown, next: NameHandler<T>): Response<T> {
  if (typeof input !== 'string') {
    return ResponseBuilder.builder<T>().message('Name must be a string').build();
  }
  return next(input.trim());
}

function requireName<T>(name: string, next: NameHandler<T>): Response<T> {
  if (name.length === 0) {
    return ResponseBuilder.builder<T>().message('Name cannot be blank').build();
  }
  return next(name);
}

export function ValidateName<Controller, T>(
  method: (this: Controller, name: string) => Response<T>,
): (this: Controller, input: unknown) => Response<T> {
  return function (this: Controller, input: unknown): Response<T> {
    return trimName(input, (name) =>
      requireName(name, (validName) => method.call(this, validName)),
    );
  };
}
