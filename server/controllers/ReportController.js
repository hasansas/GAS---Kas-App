const ReportController = {
  getMonthlyReport: function (monthLabel, token) {
    return BaseController.run('ReportController.getMonthlyReport', function () {
      BaseController.requireAuth(token);
      return ReportService.getMonthlyReport(monthLabel);
    });
  },

  getAvailableMonths: function (token) {
    return BaseController.run('ReportController.getAvailableMonths', function () {
      BaseController.requireAuth(token);
      return ReportService.getAvailableMonths();
    });
  },
};
