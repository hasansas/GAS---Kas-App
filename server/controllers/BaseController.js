/**
 * Shared plumbing for every controller: session guard + standardized
 * error handling. Controllers call `this.requireAuth(token)` before
 * touching a service, and always return through `this.run(source, fn)`.
 */
const BaseController = {
  requireAuth: function (token) {
    return AuthenticationService.verifySession(token);
  },

  run: function (source, action) {
    return ErrorHandler.handle(source, action);
  },
};
