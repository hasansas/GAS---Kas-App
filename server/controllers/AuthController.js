/**
 * Login is the only endpoint that doesn't require an existing session.
 */
const AuthController = {
  login: function (password) {
    return BaseController.run('AuthController.login', function () {
      return AuthenticationService.login(password);
    });
  },

  verify: function (token) {
    return BaseController.run('AuthController.verify', function () {
      BaseController.requireAuth(token);
      return { valid: true };
    });
  },
};
