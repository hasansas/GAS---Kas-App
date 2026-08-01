/**
 * The only file allowed to call SpreadsheetApp directly. Provides
 * row<->object mapping and key-column CRUD primitives on top of it so
 * repositories never touch raw ranges or row indices.
 */
const SpreadsheetUtil = {
  _spreadsheetCache: {},

  /** Opens (and memoizes for this execution) a Spreadsheet by ID. */
  openSpreadsheet: function (spreadsheetId) {
    if (!spreadsheetId) {
      throw new ConfigError('ID Spreadsheet belum diatur pada AppConfig.');
    }
    if (!this._spreadsheetCache[spreadsheetId]) {
      try {
        this._spreadsheetCache[spreadsheetId] = SpreadsheetApp.openById(spreadsheetId);
      } catch (e) {
        throw new RepositoryError('Spreadsheet tidak ditemukan atau tidak dapat diakses.');
      }
    }
    return this._spreadsheetCache[spreadsheetId];
  },

  /** Returns the named sheet or throws a standardized "not found" error. */
  getSheet: function (spreadsheetId, sheetName) {
    const spreadsheet = this.openSpreadsheet(spreadsheetId);
    const sheet = spreadsheet.getSheetByName(sheetName);
    if (!sheet) {
      throw new RepositoryError('Worksheet "' + sheetName + '" tidak ditemukan.');
    }
    return sheet;
  },

  /** Reads every data row and maps it to an array of header-keyed objects. */
  getAllRows: function (spreadsheetId, sheetName, headers) {
    const sheet = this.getSheet(spreadsheetId, sheetName);
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) return [];
    const values = sheet.getRange(2, 1, lastRow - 1, headers.length).getValues();
    const rows = [];
    values.forEach(function (row, i) {
      const isBlank = row.every(function (cell) {
        return cell === '' || cell === null;
      });
      if (!isBlank) {
        rows.push(SpreadsheetUtil._rowToObject(row, headers, i + 2));
      }
    });
    return rows;
  },

  /** Appends a new row built from an object keyed by header name. */
  appendRow: function (spreadsheetId, sheetName, headers, rowObject) {
    const sheet = this.getSheet(spreadsheetId, sheetName);
    sheet.appendRow(this._objectToRow(rowObject, headers));
  },

  /**
   * Finds the first row whose keyColumn value matches keyValue.
   * @returns {?object} the row as a header-keyed object, or null.
   */
  findByColumn: function (spreadsheetId, sheetName, headers, keyColumn, keyValue) {
    const rows = this.getAllRows(spreadsheetId, sheetName, headers);
    return (
      rows.find(function (row) {
        return String(row[keyColumn]) === String(keyValue);
      }) || null
    );
  },

  /**
   * Updates the first row whose keyColumn value matches keyValue with the
   * fields present in updates. Returns true if a row was updated.
   */
  updateByColumn: function (spreadsheetId, sheetName, headers, keyColumn, keyValue, updates) {
    const sheet = this.getSheet(spreadsheetId, sheetName);
    const rowIndex = this._findRowIndex(sheet, headers, keyColumn, keyValue);
    if (rowIndex === -1) return false;
    const current = this._rowToObject(
      sheet.getRange(rowIndex, 1, 1, headers.length).getValues()[0],
      headers
    );
    const merged = Object.assign({}, current, updates);
    sheet.getRange(rowIndex, 1, 1, headers.length).setValues([this._objectToRow(merged, headers)]);
    return true;
  },

  /**
   * Deletes the first row whose keyColumn value matches keyValue.
   * Returns true if a row was deleted.
   */
  deleteByColumn: function (spreadsheetId, sheetName, headers, keyColumn, keyValue) {
    const sheet = this.getSheet(spreadsheetId, sheetName);
    const rowIndex = this._findRowIndex(sheet, headers, keyColumn, keyValue);
    if (rowIndex === -1) return false;
    sheet.deleteRow(rowIndex);
    return true;
  },

  /**
   * Direct row-index update, for sheets with no natural unique key
   * column (e.g. Kalender, Pengumuman). rowIndex is the 1-based sheet
   * row previously returned as `_rowIndex` by getAllRows.
   */
  updateRow: function (spreadsheetId, sheetName, headers, rowIndex, updates) {
    const sheet = this.getSheet(spreadsheetId, sheetName);
    if (rowIndex < 2 || rowIndex > sheet.getLastRow()) return false;
    const current = this._rowToObject(sheet.getRange(rowIndex, 1, 1, headers.length).getValues()[0], headers);
    const merged = Object.assign({}, current, updates);
    sheet.getRange(rowIndex, 1, 1, headers.length).setValues([this._objectToRow(merged, headers)]);
    return true;
  },

  /** Direct row-index delete. See updateRow for when to use this. */
  deleteRow: function (spreadsheetId, sheetName, rowIndex) {
    const sheet = this.getSheet(spreadsheetId, sheetName);
    if (rowIndex < 2 || rowIndex > sheet.getLastRow()) return false;
    sheet.deleteRow(rowIndex);
    return true;
  },

  _findRowIndex: function (sheet, headers, keyColumn, keyValue) {
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) return -1;
    const keyColumnIndex = headers.indexOf(keyColumn);
    const values = sheet.getRange(2, keyColumnIndex + 1, lastRow - 1, 1).getValues();
    for (let i = 0; i < values.length; i++) {
      if (String(values[i][0]) === String(keyValue)) {
        return i + 2;
      }
    }
    return -1;
  },

  _rowToObject: function (row, headers, rowIndex) {
    const obj = { _rowIndex: rowIndex };
    headers.forEach(function (header, i) {
      const cell = row[i];
      obj[header] = cell instanceof Date ? DateUtil.formatIso(cell) : cell;
    });
    return obj;
  },

  _objectToRow: function (rowObject, headers) {
    return headers.map(function (header) {
      const value = rowObject[header];
      return typeof value === 'undefined' || value === null ? '' : value;
    });
  },
};
