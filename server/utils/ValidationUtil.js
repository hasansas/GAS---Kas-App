/**
 * Reusable server-side validators. Controllers compose these instead of
 * writing inline regex/format checks per field.
 */
const ValidationUtil = {
  MEMBER_CODE_PATTERN: /^AG\d{3,}$/,
  PHONE_PATTERN: /^0\d{9,12}$/,
  MONTH_LABEL_PATTERN: /^[A-Za-z]+\s\d{4}$/,

  required: function (value, fieldLabel) {
    if (value === undefined || value === null || String(value).trim() === '') {
      throw new ValidationError(fieldLabel + ' wajib diisi.');
    }
  },

  memberCode: function (value, fieldLabel) {
    this.required(value, fieldLabel);
    if (!this.MEMBER_CODE_PATTERN.test(value)) {
      throw new ValidationError(fieldLabel + ' harus berformat AG diikuti angka, contoh: AG001.');
    }
  },

  phone: function (value, fieldLabel) {
    this.required(value, fieldLabel);
    if (!this.PHONE_PATTERN.test(value)) {
      throw new ValidationError(fieldLabel + ' harus berupa nomor HP Indonesia yang valid, contoh: 081234567890.');
    }
  },

  status: function (value, allowedValues, fieldLabel) {
    this.required(value, fieldLabel);
    if (allowedValues.indexOf(value) === -1) {
      throw new ValidationError(fieldLabel + ' harus salah satu dari: ' + allowedValues.join(', ') + '.');
    }
  },

  monthLabel: function (value, fieldLabel) {
    this.required(value, fieldLabel);
    if (!this.MONTH_LABEL_PATTERN.test(value)) {
      throw new ValidationError(fieldLabel + ' harus berformat "Bulan Tahun", contoh: Juli 2026.');
    }
  },

  amount: function (value, fieldLabel) {
    this.required(value, fieldLabel);
    const numeric = Number(value);
    if (!Number.isFinite(numeric) || numeric <= 0) {
      throw new ValidationError(fieldLabel + ' harus berupa angka lebih dari 0.');
    }
  },
};
