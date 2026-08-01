/**
 * Business rules for Anggota: field validation and Kode Anggota
 * uniqueness. Repository access is exclusively through AnggotaRepository().
 */
const MemberService = {
  list: function (search) {
    const all = AnggotaRepository().findAll();
    if (!search) return all;
    const needle = String(search).toLowerCase();
    return all.filter(function (member) {
      return (
        String(member[SheetSchema.ANGGOTA.KODE_ANGGOTA]).toLowerCase().indexOf(needle) !== -1 ||
        String(member[SheetSchema.ANGGOTA.NAMA]).toLowerCase().indexOf(needle) !== -1 ||
        String(member[SheetSchema.ANGGOTA.KELAS]).toLowerCase().indexOf(needle) !== -1
      );
    });
  },

  countActive: function () {
    return AnggotaRepository().search(function (member) {
      return member[SheetSchema.ANGGOTA.STATUS] === StatusAnggota.AKTIF;
    }).length;
  },

  get: function (kodeAnggota) {
    const member = AnggotaRepository().findByKey(kodeAnggota);
    if (!member) {
      throw new NotFoundError('Anggota dengan kode "' + kodeAnggota + '" tidak ditemukan.');
    }
    return member;
  },

  create: function (payload) {
    this._validate(payload);
    if (AnggotaRepository().findByKey(payload[SheetSchema.ANGGOTA.KODE_ANGGOTA])) {
      throw new ValidationError('Kode Anggota sudah digunakan.');
    }
    return AnggotaRepository().create(payload);
  },

  update: function (kodeAnggota, payload) {
    this.get(kodeAnggota);
    this._validate(Object.assign({}, payload, { [SheetSchema.ANGGOTA.KODE_ANGGOTA]: kodeAnggota }));
    AnggotaRepository().updateByKey(kodeAnggota, payload);
    return this.get(kodeAnggota);
  },

  remove: function (kodeAnggota) {
    this.get(kodeAnggota);
    AnggotaRepository().deleteByKey(kodeAnggota);
  },

  _validate: function (payload) {
    ValidationUtil.memberCode(payload[SheetSchema.ANGGOTA.KODE_ANGGOTA], 'Kode Anggota');
    ValidationUtil.required(payload[SheetSchema.ANGGOTA.NAMA], 'Nama');
    ValidationUtil.required(payload[SheetSchema.ANGGOTA.NAMA_ORANG_TUA], 'Nama Orang Tua/Wali');
    ValidationUtil.required(payload[SheetSchema.ANGGOTA.KELAS], 'Kelas');
    ValidationUtil.phone(payload[SheetSchema.ANGGOTA.NOMOR_HP], 'Nomor HP');
    ValidationUtil.status(
      payload[SheetSchema.ANGGOTA.STATUS],
      [StatusAnggota.AKTIF, StatusAnggota.NONAKTIF],
      'Status'
    );
  },
};
