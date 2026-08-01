/**
 * Dynamically aggregates the monthly payment report from the selected
 * worksheet — no report data is ever stored separately (design.md
 * "Report Strategy").
 */
const ReportService = {
  getMonthlyReport: function (monthLabel) {
    const records = PaymentService.listByMonth(monthLabel);
    const totalLunas = records.filter(function (r) {
      return r[SheetSchema.PEMBAYARAN.STATUS] === StatusPembayaran.LUNAS;
    }).length;
    const totalBelumLunas = records.length - totalLunas;
    const totalNominalTerkumpul = records.reduce(function (sum, r) {
      return r[SheetSchema.PEMBAYARAN.STATUS] === StatusPembayaran.LUNAS
        ? sum + Number(r[SheetSchema.PEMBAYARAN.NOMINAL] || 0)
        : sum;
    }, 0);

    return {
      bulan: monthLabel,
      totalCatatan: records.length,
      totalLunas: totalLunas,
      totalBelumLunas: totalBelumLunas,
      totalNominalTerkumpul: totalNominalTerkumpul,
      records: records,
    };
  },

  getAvailableMonths: function () {
    return DateUtil.getAcademicYearMonthLabels();
  },
};
