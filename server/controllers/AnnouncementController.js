const AnnouncementController = {
  list: function (token) {
    return BaseController.run('AnnouncementController.list', function () {
      BaseController.requireAuth(token);
      return AnnouncementService.list();
    });
  },

  create: function (payload, token) {
    return BaseController.run('AnnouncementController.create', function () {
      BaseController.requireAuth(token);
      return AnnouncementService.create(payload);
    });
  },

  update: function (rowIndex, payload, token) {
    return BaseController.run('AnnouncementController.update', function () {
      BaseController.requireAuth(token);
      AnnouncementService.update(rowIndex, payload);
      return null;
    });
  },

  remove: function (rowIndex, token) {
    return BaseController.run('AnnouncementController.remove', function () {
      BaseController.requireAuth(token);
      AnnouncementService.remove(rowIndex);
      return null;
    });
  },
};
