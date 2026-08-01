/**
 * Reads and writes the single "Anggota" worksheet. Built lazily on first
 * use (rather than eagerly at file load) so this file's load order
 * relative to AppConfig/SheetSchema/BaseRepository never matters — Apps
 * Script does not guarantee the order in which separate files' top-level
 * code runs.
 */
let _anggotaRepository = null;

function AnggotaRepository() {
  if (!_anggotaRepository) {
    _anggotaRepository = new BaseRepository(
      AppConfig.spreadsheets.anggota,
      AppConfig.worksheets.anggota,
      sheetHeaders(SheetSchema.ANGGOTA),
      SheetSchema.ANGGOTA.KODE_ANGGOTA
    );
  }
  return _anggotaRepository;
}
