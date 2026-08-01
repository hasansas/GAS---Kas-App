# Kas Kelas

Google Apps Script + Vuetify web app for managing and publishing class cash
information (design: `../doc/design.md`).

## Architecture

```
Browser
  -> Vuetify SPA (web/html, web/js)
  -> API abstraction (web/js/api/ApiClient.js.html)
  -> Google Apps Script entry points (Code.js)
  -> Controllers (server/controllers)
  -> Services (server/services)
  -> Repositories (server/repositories)
  -> Google Sheets
```

All configuration lives in `server/config/AppConfig.js`. Nothing else in the
project hardcodes a Spreadsheet ID or password.

## One-time setup

### 1. Create the 4 Spreadsheets

**Anggota** — one worksheet named `Anggota`:

| Kode Anggota | Nama | Nama Orang Tua/Wali | Kelas | Nomor HP | Status |
|---|---|---|---|---|---|

**Pembayaran 2026-2027** — 12 worksheets, one per month, named exactly:
`2026-Juli`, `2026-Agustus`, `2026-September`, `2026-Oktober`,
`2026-November`, `2026-Desember`, `2027-Januari`, `2027-Februari`,
`2027-Maret`, `2027-April`, `2027-Mei`, `2027-Juni`. Each worksheet has the
same header row:

| Kode Anggota | Nama | Bulan | Nominal | Status | Tanggal |
|---|---|---|---|---|---|

**Kalender** — one worksheet named `Kalender`:

| Tanggal | Kegiatan |
|---|---|

**Pengumuman** — one worksheet named `Pengumuman`:

| Judul | Isi | Tanggal |
|---|---|---|

The app never scans or creates worksheets on its own — all four
spreadsheets and, for Pembayaran, all 12 monthly worksheets must exist
before the app is used. A missing worksheet returns a standardized
"worksheet tidak ditemukan" error to the admin.

### 2. Fill in AppConfig

Edit `server/config/AppConfig.js`:

- `spreadsheets.anggota` / `.pembayaran` / `.kalender` / `.pengumuman` — the 4 Spreadsheet IDs from step 1.
- `auth.password` — the shared login password.
- `auth.tokenSecret` — any long random string, used to sign session tokens.
- `academicYear.startYear` — adjust if the academic year isn't 2026-2027.

### 3. Deploy

```bash
clasp login
clasp create --type webapp --title "Kas Kelas" --rootDir .
# or, if you already have a script ID, put it in .clasp.json
clasp push
clasp deploy
```

Then open the deployed web app URL.

## Manual smoke test

After deployment: log in with the shared password, then click through each
page once — Beranda, Anggota, Laporan, Kalender, Pengumuman on the public
side, and Dashboard, Data Anggota, Pembayaran Kas, Kalender, Pengumuman on
the admin side — creating, editing, and deleting one record on each CRUD
page to confirm the Sheets read/write round-trip.
