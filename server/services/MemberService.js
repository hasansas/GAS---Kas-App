/**
 * Read-only Anggota queries. Write operations (create/update/delete) live
 * only in the admin project (../app-admin).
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
};
