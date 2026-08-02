const AnnouncementController = {
  list: function (token) {
    return BaseController.run('AnnouncementController.list', function () {
      BaseController.requireAuth(token);
      return AnnouncementService.list();
    });
  },
};
