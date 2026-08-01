/**
 * Reads and writes the single "Pengumuman" worksheet. This sheet has no
 * natural unique key column, so updates/deletes are addressed by
 * `_rowIndex` (see BaseRepository.updateByRowIndex/deleteByRowIndex).
 * Built lazily on first use — see AnggotaRepository.js for why.
 */
let _pengumumanRepository = null;

function PengumumanRepository() {
  if (!_pengumumanRepository) {
    _pengumumanRepository = new BaseRepository(
      AppConfig.spreadsheets.pengumuman,
      AppConfig.worksheets.pengumuman,
      sheetHeaders(SheetSchema.PENGUMUMAN),
      SheetSchema.PENGUMUMAN.JUDUL
    );
  }
  return _pengumumanRepository;
}
