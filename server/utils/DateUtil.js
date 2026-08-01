/**
 * Indonesian date formatting and academic-year/worksheet-name helpers.
 * Kept dependency-free (no external date library) per the technology
 * stack constraints.
 */
const DateUtil = {
  MONTH_NAMES: Object.freeze([
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ]),

  /** @returns {string} e.g. "17 Agustus 2026" */
  formatLong: function (date) {
    const d = this._toDate(date);
    return d.getDate() + ' ' + this.MONTH_NAMES[d.getMonth()] + ' ' + d.getFullYear();
  },

  /** @returns {string} e.g. "2026-08-17" (ISO, stable for sheet storage) */
  formatIso: function (date) {
    return Utilities.formatDate(this._toDate(date), AppConfig.locale.timezone, 'yyyy-MM-dd');
  },

  /** @returns {string} e.g. "Agustus 2026" */
  formatMonthLabel: function (date) {
    const d = this._toDate(date);
    return this.MONTH_NAMES[d.getMonth()] + ' ' + d.getFullYear();
  },

  /**
   * Converts a "Bulan Tahun" label (e.g. "Juli 2026") into the matching
   * Pembayaran worksheet name (e.g. "2026-Juli").
   */
  monthLabelToWorksheetName: function (monthLabel) {
    const parts = String(monthLabel || '').trim().split(/\s+/);
    if (parts.length !== 2) {
      throw new ValidationError('Format bulan tidak valid. Gunakan format "Bulan Tahun".');
    }
    const monthIndex = this.MONTH_NAMES.indexOf(parts[0]);
    const year = Number(parts[1]);
    if (monthIndex === -1 || !Number.isInteger(year)) {
      throw new ValidationError('Format bulan tidak valid. Gunakan format "Bulan Tahun".');
    }
    return year + '-' + this.MONTH_NAMES[monthIndex];
  },

  /** @returns {string} the current month as a "Bulan Tahun" label */
  getCurrentMonthLabel: function () {
    return this.formatMonthLabel(new Date());
  },

  /**
   * @returns {string[]} the 12 "Bulan Tahun" labels for the configured
   * academic year, in worksheet order (July → June).
   */
  getAcademicYearMonthLabels: function () {
    const labels = [];
    const startYear = AppConfig.academicYear.startYear;
    const startMonth = AppConfig.academicYear.startMonth - 1; // 0-indexed
    for (let i = 0; i < 12; i++) {
      const monthIndex = (startMonth + i) % 12;
      const year = startYear + Math.floor((startMonth + i) / 12);
      labels.push(this.MONTH_NAMES[monthIndex] + ' ' + year);
    }
    return labels;
  },

  _toDate: function (value) {
    if (value instanceof Date) return value;
    const parsed = new Date(value);
    if (isNaN(parsed.getTime())) {
      throw new ValidationError('Tanggal tidak valid: ' + value);
    }
    return parsed;
  },
};
