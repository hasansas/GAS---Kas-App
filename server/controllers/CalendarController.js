const CalendarController = {
  list: function (token) {
    return BaseController.run('CalendarController.list', function () {
      BaseController.requireAuth(token);
      return CalendarService.list();
    });
  },

  create: function (payload, token) {
    return BaseController.run('CalendarController.create', function () {
      BaseController.requireAuth(token);
      return CalendarService.create(payload);
    });
  },

  update: function (rowIndex, payload, token) {
    return BaseController.run('CalendarController.update', function () {
      BaseController.requireAuth(token);
      CalendarService.update(rowIndex, payload);
      return null;
    });
  },

  remove: function (rowIndex, token) {
    return BaseController.run('CalendarController.remove', function () {
      BaseController.requireAuth(token);
      CalendarService.remove(rowIndex);
      return null;
    });
  },
};
