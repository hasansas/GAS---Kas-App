/**
 * Business rules for Pengumuman. Pengumuman has no natural unique key,
 * so updates/deletes are addressed via the `_rowIndex` handle returned
 * by PengumumanRepository().findAll()/list().
 */
const AnnouncementService = {
  list: function () {
    return this._sortByDateDesc(PengumumanRepository().findAll());
  },

  getLatest: function () {
    const sorted = this._sortByDateDesc(PengumumanRepository().findAll());
    return sorted.length ? sorted[0] : null;
  },

  create: function (payload) {
    this._validate(payload);
    return PengumumanRepository().create(payload);
  },

  update: function (rowIndex, payload) {
    this._validate(payload);
    if (!PengumumanRepository().updateByRowIndex(rowIndex, payload)) {
      throw new NotFoundError('Pengumuman tidak ditemukan.');
    }
  },

  remove: function (rowIndex) {
    if (!PengumumanRepository().deleteByRowIndex(rowIndex)) {
      throw new NotFoundError('Pengumuman tidak ditemukan.');
    }
  },

  _validate: function (payload) {
    ValidationUtil.required(payload[SheetSchema.PENGUMUMAN.JUDUL], 'Judul');
    ValidationUtil.required(payload[SheetSchema.PENGUMUMAN.ISI], 'Isi');
    ValidationUtil.required(payload[SheetSchema.PENGUMUMAN.TANGGAL], 'Tanggal');
  },

  _sortByDateDesc: function (items) {
    return items.slice().sort(function (a, b) {
      return String(b[SheetSchema.PENGUMUMAN.TANGGAL]).localeCompare(String(a[SheetSchema.PENGUMUMAN.TANGGAL]));
    });
  },
};
