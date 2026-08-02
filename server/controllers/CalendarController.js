const CalendarController = {
  list: function (token) {
    return BaseController.run('CalendarController.list', function () {
      BaseController.requireAuth(token);
      return CalendarService.list();
    });
  },
};
