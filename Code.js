/**
 * Entry point. Every function below is a thin, one-line delegation to a
 * Controller — this file must never contain business logic or touch
 * Google Sheets directly. The frontend never calls these via
 * google.script.run directly either; it always goes through
 * web/js/api/ApiClient.js.html.
 */

function doGet() {
  return HtmlService.createTemplateFromFile('web/html/Index')
    .evaluate()
    .setTitle(AppConfig.app.name)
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

function apiCreateMember(payload, token) {
  return MemberController.create(payload, token);
}

function apiUpdateMember(kodeAnggota, payload, token) {
  return MemberController.update(kodeAnggota, payload, token);
}

function apiDeleteMember(kodeAnggota, token) {
  return MemberController.remove(kodeAnggota, token);
}

// --- Pembayaran -----------------------------------------------------------

function apiListPayments(monthLabel, token) {
  return PaymentController.list(monthLabel, token);
}

function apiCreatePayment(monthLabel, payload, token) {
  return PaymentController.create(monthLabel, payload, token);
}

function apiUpdatePayment(monthLabel, kodeAnggota, payload, token) {
  return PaymentController.update(monthLabel, kodeAnggota, payload, token);
}

function apiDeletePayment(monthLabel, kodeAnggota, token) {
  return PaymentController.remove(monthLabel, kodeAnggota, token);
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

function apiCreateCalendarEvent(payload, token) {
  return CalendarController.create(payload, token);
}

function apiUpdateCalendarEvent(rowIndex, payload, token) {
  return CalendarController.update(rowIndex, payload, token);
}

function apiDeleteCalendarEvent(rowIndex, token) {
  return CalendarController.remove(rowIndex, token);
}

// --- Pengumuman ---------------------------------------------------------

function apiListAnnouncements(token) {
  return AnnouncementController.list(token);
}

function apiCreateAnnouncement(payload, token) {
  return AnnouncementController.create(payload, token);
}

function apiUpdateAnnouncement(rowIndex, payload, token) {
  return AnnouncementController.update(rowIndex, payload, token);
}

function apiDeleteAnnouncement(rowIndex, token) {
  return AnnouncementController.remove(rowIndex, token);
}

// --- Dashboard ----------------------------------------------------------

function apiGetDashboardSummary(token) {
  return DashboardController.getSummary(token);
}
