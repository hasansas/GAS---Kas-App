/**
 * Indonesian Rupiah formatting (server-side; the client has its own
 * mirror in CurrencyFormatter.js.html so the UI never round-trips to the
 * server just to display a number).
 */
const CurrencyUtil = {
  /** @returns {string} e.g. "Rp50.000" */
  format: function (amount) {
    const rounded = Math.round(Number(amount) || 0);
    const withThousands = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return 'Rp' + withThousands;
  },
};
