/**
 * Single source of truth for every configurable value in the application.
 * Nothing outside this file may hardcode a Spreadsheet ID, password, or
 * environment-specific setting.
 */
const AppConfig = Object.freeze({
  app: {
    name: 'Kas Kelas',
    version: '1.0.0',
  },

  locale: {
    timezone: 'Asia/Jakarta',
    locale: 'id-ID',
    currency: 'IDR',
    dateFormat: 'DD MMMM YYYY',
  },

  academicYear: {
    label: '2026-2027',
    startYear: 2026,
    // 1-indexed calendar month the academic year starts in (July).
    startMonth: 7,
  },

  auth: {
    // MVP shared password. Change before deployment.
    password: '123456',
    // Secret used to sign session tokens. Change before deployment.
    tokenSecret: '8xrVFWYboPR5pcZ9fmGmvRBG',
    sessionDurationMinutes: 120,
  },

  // Spreadsheet IDs must be filled in before deployment. Repositories read
  // exclusively from this object; never hardcode an ID anywhere else.
  spreadsheets: {
    anggota: '13UYtjM9N6hPZcS1ovcuPyUjuNH3tFgjLjZyWIvdc5Lw',
    pembayaran: '1WlNHOku2pjiReEtJdM1VQ6KVzCj_kvn9yISl1OhzLzU',
    kalender: '1E4EFyOxO_SvMk4s3GpwWzOlVNDeVhX_ucZ4H5mZdIT8',
    pengumuman: '1H59VLLUPQD-xBcarSo87txc365QYZ9tLqtqmDTQWflQ',
  },

  // Worksheet names for the single-sheet spreadsheets. The Pembayaran
  // worksheet name is computed at runtime by DateUtil (one per month).
  worksheets: {
    anggota: 'Anggota',
    kalender: 'Kalender',
    pengumuman: 'Pengumuman',
  },

  ui: {
    itemsPerPage: 10,
    dashboardUpcomingLimit: 3,
  },
});
