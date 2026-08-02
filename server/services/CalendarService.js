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
      return String(a[SheetSchema.KALENDER.TANGGAL]).localeCompare(String(b[SheetSchema.KALENDER.TANGGAL]));
    });
  },
};
