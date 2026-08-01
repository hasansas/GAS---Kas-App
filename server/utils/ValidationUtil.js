/**
 * Reusable server-side validators. Controllers compose these instead of
 * writing inline regex/format checks per field. Only the rules this
 * read-only site actually needs (login password, Laporan's month
 * selector) live here — field validators for write payloads
 * (memberCode/phone/status/amount) live only in the admin project
 * (../app-admin), which is the only place that accepts writes.
 */
const ValidationUtil = {
  MONTH_LABEL_PATTERN: /^[A-Za-z]+\s\d{4}$/,

  required: function (value, fieldLabel) {
    if (value === undefined || value === null || String(value).trim() === '') {
      throw new ValidationError(fieldLabel + ' wajib diisi.');
    }
  },

  monthLabel: function (value, fieldLabel) {
    this.required(value, fieldLabel);
    if (!this.MONTH_LABEL_PATTERN.test(value)) {
      throw new ValidationError(fieldLabel + ' harus berformat "Bulan Tahun", contoh: Juli 2026.');
    }
  },
};
