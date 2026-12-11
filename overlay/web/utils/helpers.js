// Wraps an async route handler so rejected promises go to next() -> globalErrorHandler.
export const catchAsync = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);


