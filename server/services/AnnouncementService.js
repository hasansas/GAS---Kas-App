/**
 * Read-only Pengumuman queries. Write operations (create/update/delete)
 * live only in the admin project (../app-admin).
 */
const AnnouncementService = {
  list: function () {
    return this._sortByDateDesc(PengumumanRepository().findAll());
  },

  _sortByDateDesc: function (items) {
    return items.slice().sort(function (a, b) {
      return String(b[SheetSchema.PENGUMUMAN.TANGGAL]).localeCompare(String(a[SheetSchema.PENGUMUMAN.TANGGAL]));
    });
  },
};
