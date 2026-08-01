/**
 * Builds the standardized {success, code, message, data} envelope every
 * exposed API function returns. Never expose a raw exception to the client.
 */
const ResponseUtil = {
  success: function (data, message) {
    return {
      success: true,
      code: ApiCodes.OK,
      message: message || ApiMessages[ApiCodes.OK],
      data: typeof data === 'undefined' ? null : data,
    };
  },

  error: function (appError) {
    const code = appError && appError.code ? appError.code : ApiCodes.SERVER_ERROR;
    return {
      success: false,
      code: code,
      message: (appError && appError.message) || ApiMessages[code],
      data: null,
      fieldErrors: (appError && appError.fieldErrors) || null,
    };
  },
};
