# Kas Kelas

Google Apps Script + Vuetify **public, read-only** web app for viewing
class cash information (design: `../doc/design.md`). Management
(create/update/delete, Dashboard) lives in the separate `../app-admin`
project — see its README for that side.

## Architecture

```
Browser
  -> Vuetify SPA (web/html, web/js)
  -> API abstraction (web/js/api/ApiClient.html)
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

| Kode Anggota | Nama | Kelas | Bulan | Nominal | Status | Tanggal |
|---|---|---|---|---|---|---|

**Kalender** — one worksheet named `Kalender`:

| Tanggal | Kegiatan | Deskripsi | Jam | Tempat |
|---|---|---|---|---|

**Pengumuman** — one worksheet named `Pengumuman`:

| Judul | Isi | Tanggal |
|---|---|---|

The app never scans or creates worksheets on its own — all four
spreadsheets and, for Pembayaran, all 12 monthly worksheets must exist
before the app is used. A missing worksheet returns a standardized
"worksheet tidak ditemukan" error.

Data is entered through the admin app (`../app-admin`), not here — this
project only reads.

### 2. Fill in AppConfig

Edit `server/config/AppConfig.js`:

- `spreadsheets.anggota` / `.pembayaran` / `.kalender` / `.pengumuman` — the 4 Spreadsheet IDs from step 1. **Keep these identical to `../app-admin/server/config/AppConfig.js`** — both projects read/write the same Sheets.
- `auth.password` — the public login password. Must differ from the admin app's password.
- `auth.tokenSecret` — any long random string, used to sign session tokens. Must differ from the admin app's `tokenSecret`.
- `academicYear.startYear` — adjust if the academic year isn't 2026-2027 (must match the admin app).

### 3. Deploy

```bash
clasp login
clasp create --type webapp --title "Kas Kelas" --rootDir .
# or, if you already have a script ID, put it in .clasp.json
clasp push
clasp deploy
```

Then open the deployed web app URL. This produces a different `.../exec`
URL than the admin app (`../app-admin`) — they are independent
deployments.

## Manual smoke test

After deployment: log in with the public password, then click through each
page once — Beranda, Anggota, Laporan, Kalender, Pengumuman — and confirm
the data matches what's in the spreadsheets (edit something via the admin
app, then refresh here to confirm it appears).
