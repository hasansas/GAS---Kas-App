/**
 * Centralized logging. Business logic must never call Logger.log directly
 * so the log format and level filtering stay in one place.
 */
const LoggerUtil = {
  LEVEL: Object.freeze({
    INFO: 'INFO',
    WARNING: 'WARNING',
    ERROR: 'ERROR',
    DEBUG: 'DEBUG',
  }),

  info: function (source, message) {
    this._write(this.LEVEL.INFO, source, message);
  },

  warning: function (source, message) {
    this._write(this.LEVEL.WARNING, source, message);
  },

  error: function (source, message) {
    this._write(this.LEVEL.ERROR, source, message);
  },

  debug: function (source, message) {
    this._write(this.LEVEL.DEBUG, source, message);
  },

  _write: function (level, source, message) {
    Logger.log('[%s] [%s] %s', level, source, message);
  },
};
