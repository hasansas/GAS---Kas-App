const PaymentController = {
  list: function (monthLabel, token) {
    return BaseController.run('PaymentController.list', function () {
      BaseController.requireAuth(token);
      return PaymentService.listByMonth(monthLabel);
    });
  },

  create: function (monthLabel, payload, token) {
    return BaseController.run('PaymentController.create', function () {
      BaseController.requireAuth(token);
      return PaymentService.create(monthLabel, payload);
    });
  },

  update: function (monthLabel, kodeAnggota, payload, token) {
    return BaseController.run('PaymentController.update', function () {
      BaseController.requireAuth(token);
      return PaymentService.update(monthLabel, kodeAnggota, payload);
    });
  },

  remove: function (monthLabel, kodeAnggota, token) {
    return BaseController.run('PaymentController.remove', function () {
      BaseController.requireAuth(token);
      PaymentService.remove(monthLabel, kodeAnggota);
      return null;
    });
  },
};
