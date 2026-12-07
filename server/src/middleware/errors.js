export class HttpError extends Error {
  constructor(statusCode, message, details) {
    super(message);
    this.name = "HttpError";
    this.statusCode = statusCode;
    this.details = details;
  }
}

export function asyncHandler(handler) {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}

export function notFoundHandler(req, res) {
  res.status(404).json({ error: `No route for ${req.method} ${req.path}` });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  let statusCode = error.statusCode ?? error.status ?? 500;
  let message = statusCode >= 500 ? "An unexpected server error occurred." : error.message;
  let details = error.details;

  if (error.code === 11000) {
    statusCode = 409;
    message = "A record with that unique value already exists.";
    details = undefined;
  } else if (error.name === "ValidationError") {
    statusCode = 400;
    message = "The submitted data is invalid.";
    details = Object.values(error.errors).map((issue) => ({
      field: issue.path,
      message: issue.message,
    }));
  } else if (error.type === "entity.too.large") {
    statusCode = 413;
    message = "The request body is too large.";
  } else if (error.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Request body must contain valid JSON.";
  }

  if (statusCode >= 500) {
    console.error(error);
  }

  res.status(statusCode).json(details ? { error: message, details } : { error: message });
}
