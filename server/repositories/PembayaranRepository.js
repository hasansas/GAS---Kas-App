/**
 * Reads and writes a single month's Pembayaran worksheet. Per the
 * "one worksheet per month" strategy, every method takes the exact
 * worksheet name (e.g. "2026-Juli") and only ever opens that sheet —
 * it never scans the whole spreadsheet. Built lazily on first use — see
 * AnggotaRepository.js for why.
 */
let _pembayaranRepository = null;

function PembayaranRepository() {
  if (_pembayaranRepository) return _pembayaranRepository;

  const spreadsheetId = AppConfig.spreadsheets.pembayaran;
  const headers = sheetHeaders(SheetSchema.PEMBAYARAN);
  const keyColumn = SheetSchema.PEMBAYARAN.KODE_ANGGOTA;

  _pembayaranRepository = {
    findAllInWorksheet: function (worksheetName) {
      return SpreadsheetUtil.getAllRows(spreadsheetId, worksheetName, headers);
    },

    findByMemberCode: function (worksheetName, kodeAnggota) {
      return SpreadsheetUtil.findByColumn(spreadsheetId, worksheetName, headers, keyColumn, kodeAnggota);
    },

    create: function (worksheetName, rowObject) {
      SpreadsheetUtil.appendRow(spreadsheetId, worksheetName, headers, rowObject);
      return rowObject;
    },

    updateByMemberCode: function (worksheetName, kodeAnggota, updates) {
      return SpreadsheetUtil.updateByColumn(spreadsheetId, worksheetName, headers, keyColumn, kodeAnggota, updates);
    },

    deleteByMemberCode: function (worksheetName, kodeAnggota) {
      return SpreadsheetUtil.deleteByColumn(spreadsheetId, worksheetName, headers, keyColumn, kodeAnggota);
    },
  };

  return _pembayaranRepository;
}
