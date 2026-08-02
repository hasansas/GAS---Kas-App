/**
 * Read-only Kalender queries. Write operations (create/update/delete)
 * live only in the admin project (../app-admin).
 */
const CalendarService = {
  list: function () {
    return this._sortByDate(KalenderRepository().findAll());
  },

  _sortByDate: function (events) {
    return events.slice().sort(function (a, b) {
      const aDateTime = String(a[SheetSchema.KALENDER.TANGGAL]) + ' ' + String(a[SheetSchema.KALENDER.JAM] || '');
      const bDateTime = String(b[SheetSchema.KALENDER.TANGGAL]) + ' ' + String(b[SheetSchema.KALENDER.JAM] || '');
      return aDateTime.localeCompare(bDateTime);
    });
  },
};
