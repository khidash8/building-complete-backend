class ApiError extends Error {
  constructor(
    statusCode,
    message = "something went wrong",
    data = null,
    stack = "",
    error = [],
  ) {
    super(message);
    this.statusCode = statusCode;
    this.data = null;
    this.message = message;
    this.erros = error;
    this.success = false;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export { ApiError };
