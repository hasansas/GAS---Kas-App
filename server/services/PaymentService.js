/**
 * Read-only Pembayaran queries, used internally by ReportService to
 * build the monthly report. Write operations (create/update/delete) live
 * only in the admin project (../app-admin).
 */
const PaymentService = {
  listByMonth: function (monthLabel) {
    ValidationUtil.monthLabel(monthLabel, 'Bulan');
    const worksheetName = DateUtil.monthLabelToWorksheetName(monthLabel);
    return PembayaranRepository().findAllInWorksheet(worksheetName);
  },
};
