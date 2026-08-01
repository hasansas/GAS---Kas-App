/**
 * Thin aggregator for the admin dashboard: assembles values already
 * computed by the domain services, no business logic of its own.
 */
const DashboardController = {
  getSummary: function (token) {
    return BaseController.run('DashboardController.getSummary', function () {
      BaseController.requireAuth(token);
      const monthLabel = DateUtil.getCurrentMonthLabel();
      const report = ReportService.getMonthlyReport(monthLabel);
      return {
        bulanBerjalan: monthLabel,
        totalAnggotaAktif: MemberService.countActive(),
        totalTerkumpulBulanIni: report.totalNominalTerkumpul,
        totalLunasBulanIni: report.totalLunas,
        totalBelumLunasBulanIni: report.totalBelumLunas,
        pengumumanTerbaru: AnnouncementService.getLatest(),
        kegiatanMendatang: CalendarService.getUpcoming(AppConfig.ui.dashboardUpcomingLimit),
      };
    });
  },
};
