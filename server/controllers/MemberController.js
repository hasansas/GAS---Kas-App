const MemberController = {
  list: function (search, token) {
    return BaseController.run('MemberController.list', function () {
      BaseController.requireAuth(token);
      return MemberService.list(search);
    });
  },
};
