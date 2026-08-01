/**
 * Business rules for Pembayaran: resolves the correct monthly worksheet,
 * validates payment fields, and snapshots the member's Nama at the time
 * a payment record is created (see design.md "Snapshot Strategy").
 * Kode Anggota is always the association key — never Nama.
 */
const PaymentService = {
  listByMonth: function (monthLabel) {
    ValidationUtil.monthLabel(monthLabel, 'Bulan');
    const worksheetName = DateUtil.monthLabelToWorksheetName(monthLabel);
    return PembayaranRepository().findAllInWorksheet(worksheetName);
  },

  create: function (monthLabel, payload) {
    ValidationUtil.monthLabel(monthLabel, 'Bulan');
    const kodeAnggota = payload[SheetSchema.PEMBAYARAN.KODE_ANGGOTA];
    ValidationUtil.memberCode(kodeAnggota, 'Kode Anggota');
    ValidationUtil.amount(payload[SheetSchema.PEMBAYARAN.NOMINAL], 'Nominal');
    ValidationUtil.status(
      payload[SheetSchema.PEMBAYARAN.STATUS],
      [StatusPembayaran.LUNAS, StatusPembayaran.BELUM_LUNAS],
      'Status'
    );

    const member = MemberService.get(kodeAnggota);
    const worksheetName = DateUtil.monthLabelToWorksheetName(monthLabel);
    if (PembayaranRepository().findByMemberCode(worksheetName, kodeAnggota)) {
      throw new ValidationError('Anggota ini sudah memiliki catatan pembayaran untuk bulan ' + monthLabel + '.');
    }

    const record = {
      [SheetSchema.PEMBAYARAN.KODE_ANGGOTA]: kodeAnggota,
      [SheetSchema.PEMBAYARAN.NAMA]: member[SheetSchema.ANGGOTA.NAMA],
      [SheetSchema.PEMBAYARAN.BULAN]: monthLabel,
      [SheetSchema.PEMBAYARAN.NOMINAL]: Number(payload[SheetSchema.PEMBAYARAN.NOMINAL]),
      [SheetSchema.PEMBAYARAN.STATUS]: payload[SheetSchema.PEMBAYARAN.STATUS],
      [SheetSchema.PEMBAYARAN.TANGGAL]:
        payload[SheetSchema.PEMBAYARAN.STATUS] === StatusPembayaran.LUNAS
          ? payload[SheetSchema.PEMBAYARAN.TANGGAL] || DateUtil.formatIso(new Date())
          : '',
    };
    return PembayaranRepository().create(worksheetName, record);
  },

  update: function (monthLabel, kodeAnggota, payload) {
    ValidationUtil.monthLabel(monthLabel, 'Bulan');
    ValidationUtil.memberCode(kodeAnggota, 'Kode Anggota');
    ValidationUtil.amount(payload[SheetSchema.PEMBAYARAN.NOMINAL], 'Nominal');
    ValidationUtil.status(
      payload[SheetSchema.PEMBAYARAN.STATUS],
      [StatusPembayaran.LUNAS, StatusPembayaran.BELUM_LUNAS],
      'Status'
    );

    const worksheetName = DateUtil.monthLabelToWorksheetName(monthLabel);
    if (!PembayaranRepository().findByMemberCode(worksheetName, kodeAnggota)) {
      throw new NotFoundError('Catatan pembayaran tidak ditemukan untuk bulan ' + monthLabel + '.');
    }
    const updates = {
      [SheetSchema.PEMBAYARAN.NOMINAL]: Number(payload[SheetSchema.PEMBAYARAN.NOMINAL]),
      [SheetSchema.PEMBAYARAN.STATUS]: payload[SheetSchema.PEMBAYARAN.STATUS],
      [SheetSchema.PEMBAYARAN.TANGGAL]:
        payload[SheetSchema.PEMBAYARAN.STATUS] === StatusPembayaran.LUNAS
          ? payload[SheetSchema.PEMBAYARAN.TANGGAL] || DateUtil.formatIso(new Date())
          : '',
    };
    PembayaranRepository().updateByMemberCode(worksheetName, kodeAnggota, updates);
    return PembayaranRepository().findByMemberCode(worksheetName, kodeAnggota);
  },

  remove: function (monthLabel, kodeAnggota) {
    ValidationUtil.monthLabel(monthLabel, 'Bulan');
    const worksheetName = DateUtil.monthLabelToWorksheetName(monthLabel);
    if (!PembayaranRepository().deleteByMemberCode(worksheetName, kodeAnggota)) {
      throw new NotFoundError('Catatan pembayaran tidak ditemukan untuk bulan ' + monthLabel + '.');
    }
  },
};
