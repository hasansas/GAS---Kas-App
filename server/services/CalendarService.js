/**
 * Business rules for Kalender. Kalender has no natural unique key, so
 * updates/deletes are addressed via the `_rowIndex` handle returned by
 * KalenderRepository().findAll()/list().
 */
const CalendarService = {
  list: function () {
    return this._sortByDate(KalenderRepository().findAll());
  },

  getUpcoming: function (limit) {
    const today = DateUtil.formatIso(new Date());
    const upcoming = this._sortByDate(
      KalenderRepository().search(function (event) {
        return event[SheetSchema.KALENDER.TANGGAL] >= today;
      })
    );
    return upcoming.slice(0, limit);
  },

  create: function (payload) {
    this._validate(payload);
    return KalenderRepository().create(payload);
  },

  update: function (rowIndex, payload) {
    this._validate(payload);
    if (!KalenderRepository().updateByRowIndex(rowIndex, payload)) {
      throw new NotFoundError('Kegiatan tidak ditemukan.');
    }
  },

  remove: function (rowIndex) {
    if (!KalenderRepository().deleteByRowIndex(rowIndex)) {
      throw new NotFoundError('Kegiatan tidak ditemukan.');
    }
  },

  _validate: function (payload) {
    ValidationUtil.required(payload[SheetSchema.KALENDER.TANGGAL], 'Tanggal');
    ValidationUtil.required(payload[SheetSchema.KALENDER.KEGIATAN], 'Kegiatan');
  },

  _sortByDate: function (events) {
    return events.slice().sort(function (a, b) {
      return String(a[SheetSchema.KALENDER.TANGGAL]).localeCompare(String(b[SheetSchema.KALENDER.TANGGAL]));
    });
  },
};
