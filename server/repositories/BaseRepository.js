/**
 * Generic CRUD + search over a single (spreadsheetId, sheetName) pair.
 * Repositories only talk to Google Sheets through SpreadsheetUtil — no
 * validation, formatting, or cross-entity logic belongs here.
 */
class BaseRepository {
  /**
   * @param {string} spreadsheetId
   * @param {string} sheetName
   * @param {string[]} headers
   * @param {string} keyColumn
   */
  constructor(spreadsheetId, sheetName, headers, keyColumn) {
    this.spreadsheetId = spreadsheetId;
    this.sheetName = sheetName;
    this.headers = headers;
    this.keyColumn = keyColumn;
  }

  findAll() {
    return SpreadsheetUtil.getAllRows(this.spreadsheetId, this.sheetName, this.headers);
  }

  findByKey(keyValue) {
    return SpreadsheetUtil.findByColumn(this.spreadsheetId, this.sheetName, this.headers, this.keyColumn, keyValue);
  }

  search(predicate) {
    return this.findAll().filter(predicate);
  }

  create(rowObject) {
    SpreadsheetUtil.appendRow(this.spreadsheetId, this.sheetName, this.headers, rowObject);
    return rowObject;
  }

  updateByKey(keyValue, updates) {
    return SpreadsheetUtil.updateByColumn(
      this.spreadsheetId,
      this.sheetName,
      this.headers,
      this.keyColumn,
      keyValue,
      updates
    );
  }

  deleteByKey(keyValue) {
    return SpreadsheetUtil.deleteByColumn(this.spreadsheetId, this.sheetName, this.headers, this.keyColumn, keyValue);
  }

  /**
   * For sheets with no natural unique key column (Kalender, Pengumuman):
   * update/delete by the `_rowIndex` handle returned on every row by
   * findAll()/search().
   */
  updateByRowIndex(rowIndex, updates) {
    return SpreadsheetUtil.updateRow(this.spreadsheetId, this.sheetName, this.headers, rowIndex, updates);
  }

  deleteByRowIndex(rowIndex) {
    return SpreadsheetUtil.deleteRow(this.spreadsheetId, this.sheetName, rowIndex);
  }
}
