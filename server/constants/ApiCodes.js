/**
 * Standardized response codes and their default Indonesian messages.
 * A message can always be overridden by the throwing code; these are the
 * fallback used when a more specific message isn't provided.
 */
const ApiCodes = Object.freeze({
  OK: 'OK',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  CONFIG_ERROR: 'CONFIG_ERROR',
  SHEET_ERROR: 'SHEET_ERROR',
  SERVER_ERROR: 'SERVER_ERROR',
});

const ApiMessages = Object.freeze({
  [ApiCodes.OK]: 'Berhasil.',
  [ApiCodes.VALIDATION_ERROR]: 'Data yang dikirim tidak valid.',
  [ApiCodes.UNAUTHORIZED]: 'Sesi tidak valid. Silakan masuk kembali.',
  [ApiCodes.FORBIDDEN]: 'Anda tidak memiliki akses untuk melakukan aksi ini.',
  [ApiCodes.NOT_FOUND]: 'Data tidak ditemukan.',
  [ApiCodes.CONFIG_ERROR]: 'Konfigurasi aplikasi belum lengkap.',
  [ApiCodes.SHEET_ERROR]: 'Spreadsheet atau worksheet tidak ditemukan.',
  [ApiCodes.SERVER_ERROR]: 'Terjadi kesalahan pada server. Silakan coba lagi.',
});
