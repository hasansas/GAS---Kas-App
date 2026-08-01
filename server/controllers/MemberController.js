const MemberController = {
  list: function (search, token) {
    return BaseController.run('MemberController.list', function () {
      BaseController.requireAuth(token);
      return MemberService.list(search);
    });
  },

  create: function (payload, token) {
    return BaseController.run('MemberController.create', function () {
      BaseController.requireAuth(token);
      return MemberService.create(payload);
    });
  },

  update: function (kodeAnggota, payload, token) {
    return BaseController.run('MemberController.update', function () {
      BaseController.requireAuth(token);
      return MemberService.update(kodeAnggota, payload);
    });
  },

  remove: function (kodeAnggota, token) {
    return BaseController.run('MemberController.remove', function () {
      BaseController.requireAuth(token);
      MemberService.remove(kodeAnggota);
      return null;
    });
  },
};
