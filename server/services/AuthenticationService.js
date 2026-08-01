/**
 * MVP shared-password authentication. Issues a signed, time-limited
 * session token on successful login; every other service/controller in
 * the app is gated by AuthenticationService.verifySession.
 */
const AuthenticationService = {
  login: function (password) {
    ValidationUtil.required(password, 'Kata sandi');
    if (password !== AppConfig.auth.password) {
      throw new UnauthorizedError('Kata sandi salah.');
    }
    const expiresAt = Date.now() + AppConfig.auth.sessionDurationMinutes * 60 * 1000;
    return {
      token: this._signToken({ role: RoleConstants.ADMIN, exp: expiresAt }),
      expiresAt: expiresAt,
    };
  },

  /**
   * Throws UnauthorizedError if the token is missing, malformed, forged,
   * or expired. Every controller action (except login) must call this
   * before touching a service.
   */
  verifySession: function (token) {
    if (!token || typeof token !== 'string' || token.indexOf('.') === -1) {
      throw new UnauthorizedError();
    }
    const separatorIndex = token.lastIndexOf('.');
    const payloadPart = token.substring(0, separatorIndex);
    const signaturePart = token.substring(separatorIndex + 1);
    const expectedSignature = this._sign(payloadPart);
    if (signaturePart !== expectedSignature) {
      throw new UnauthorizedError();
    }
    let payload;
    try {
      payload = JSON.parse(Utilities.newBlob(Utilities.base64Decode(payloadPart)).getDataAsString());
    } catch (e) {
      throw new UnauthorizedError();
    }
    if (!payload.exp || payload.exp < Date.now()) {
      throw new UnauthorizedError('Sesi telah berakhir. Silakan masuk kembali.');
    }
    return payload;
  },

  _signToken: function (payload) {
    const payloadPart = Utilities.base64Encode(JSON.stringify(payload));
    return payloadPart + '.' + this._sign(payloadPart);
  },

  _sign: function (payloadPart) {
    const rawSignature = Utilities.computeHmacSha256Signature(payloadPart, AppConfig.auth.tokenSecret);
    return rawSignature
      .map(function (byte) {
        return ((byte < 0 ? byte + 256 : byte) | 0x100).toString(16).slice(1);
      })
      .join('');
  },
};
