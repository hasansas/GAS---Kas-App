/**
 * Reads and writes the single "Kalender" worksheet. Built lazily on
 * first use — see AnggotaRepository.js for why.
 */
let _kalenderRepository = null;

function KalenderRepository() {
  if (!_kalenderRepository) {
    _kalenderRepository = new BaseRepository(
      AppConfig.spreadsheets.kalender,
      AppConfig.worksheets.kalender,
      sheetHeaders(SheetSchema.KALENDER),
      SheetSchema.KALENDER.TANGGAL
    );
  }
  return _kalenderRepository;
}
