export interface Response<T> {
  ok: boolean;
  message: string;
  data: T | null;
}

export class ResponseBuilder<T> {
  private readonly response: Response<T> = {
    ok: false,
    message: '',
    data: null,
  };

  private constructor() {}

  static builder<T>(): ResponseBuilder<T> {
    return new ResponseBuilder<T>();
  }

  ok(ok: boolean): this {
    this.response.ok = ok;
    return this;
  }

  message(message: string): this {
    this.response.message = message;
    return this;
  }

  data(data: T | null): this {
    this.response.data = data;
    return this;
  }

  build(): Response<T> {
    return { ...this.response };
  }
}
