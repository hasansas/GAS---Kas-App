/**
 * Wraps a controller action so every exposed API function returns a
 * standardized response instead of letting a raw exception reach the
 * client. Known AppError subclasses are passed through as-is; anything
 * else is logged and converted into a generic server error.
 */
const ErrorHandler = {
  handle: function (source, action) {
    try {
      const data = action();
      return ResponseUtil.success(data);
    } catch (error) {
      if (error instanceof AppError) {
        LoggerUtil.warning(source, error.message);
        return ResponseUtil.error(error);
      }
      LoggerUtil.error(source, error && error.stack ? error.stack : String(error));
      return ResponseUtil.error(new ServiceError(ApiMessages[ApiCodes.SERVER_ERROR]));
    }
  },
};
