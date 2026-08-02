/**
 * Column headers (in sheet order) and enum values for every worksheet.
 * Repositories and services must reference these constants instead of
 * repeating column names as string literals.
 */
const SheetSchema = Object.freeze({
  ANGGOTA: Object.freeze({
    KODE_ANGGOTA: 'Kode Anggota',
    NAMA: 'Nama',
    NAMA_ORANG_TUA: 'Nama Orang Tua/Wali',
    KELAS: 'Kelas',
    NOMOR_HP: 'Nomor HP',
    STATUS: 'Status',
  }),

  PEMBAYARAN: Object.freeze({
    KODE_ANGGOTA: 'Kode Anggota',
    NAMA: 'Nama',
    KELAS: 'Kelas',
    BULAN: 'Bulan',
    NOMINAL: 'Nominal',
    STATUS: 'Status',
    TANGGAL: 'Tanggal',
  }),

  KALENDER: Object.freeze({
    TANGGAL: 'Tanggal',
    KEGIATAN: 'Kegiatan',
    DESKRIPSI: 'Deskripsi',
    JAM: 'Jam',
    TEMPAT: 'Tempat',
  }),

  PENGUMUMAN: Object.freeze({
    JUDUL: 'Judul',
    ISI: 'Isi',
    TANGGAL: 'Tanggal',
  }),
});

const StatusAnggota = Object.freeze({
  AKTIF: 'Aktif',
  NONAKTIF: 'Nonaktif',
});

const StatusPembayaran = Object.freeze({
  LUNAS: 'Lunas',
  BELUM_LUNAS: 'Belum Lunas',
});

function sheetHeaders(schema) {
  return Object.keys(schema).map(function (key) {
    return schema[key];
  });
}
