/**
 * Entry point. Every function below is a thin, one-line delegation to a
 * Controller — this file must never contain business logic or touch
 * Google Sheets directly. The frontend never calls these via
 * google.script.run directly either; it always goes through
 * web/js/api/ApiClient.html.
 *
 * This is the PUBLIC, read-only site. Management (create/update/delete,
 * Dashboard) lives in the separate ../app-admin project.
 */

function doGet() {
  return HtmlService.createTemplateFromFile('web/html/Index')
    .evaluate()
    .setTitle(AppConfig.app.name)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

// --- Auth -------------------------------------------------------------

function apiLogin(password) {
  return AuthController.login(password);
}

function apiVerifySession(token) {
  return AuthController.verify(token);
}

// --- Anggota ------------------------------------------------------------

function apiListMembers(search, token) {
  return MemberController.list(search, token);
}

// --- Laporan ----------------------------------------------------------

function apiGetMonthlyReport(monthLabel, token) {
  return ReportController.getMonthlyReport(monthLabel, token);
}

function apiGetAvailableMonths(token) {
  return ReportController.getAvailableMonths(token);
}

// --- Kalender ---------------------------------------------------------

function apiListCalendarEvents(token) {
  return CalendarController.list(token);
}

// --- Pengumuman ---------------------------------------------------------

function apiListAnnouncements(token) {
  return AnnouncementController.list(token);
}
