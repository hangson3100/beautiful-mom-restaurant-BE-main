const { Router } = require("express");

const {
  isLoggedIn,
  isAuthenticated,
  authorize,
} = require("../middlewares/auth.middleware");
const { SCOPES } = require("../config/user.config");
const {
  getInvoices,
  getInvoicesInit,
  getInvoiceOrders,
  searchInvoices,
} = require("../controllers/invoice.controller");

const router = Router();

router.get(
  "/search",
  isLoggedIn,
  isAuthenticated,
  authorize([SCOPES.INVOICES]),
  searchInvoices
);
router.get(
  "/",
  isLoggedIn,
  isAuthenticated,
  authorize([SCOPES.INVOICES]),
  getInvoices
);
router.get(
  "/init",
  isLoggedIn,
  isAuthenticated,
  authorize([SCOPES.INVOICES]),
  getInvoicesInit
);

router.post(
  "/orders",
  isLoggedIn,
  isAuthenticated,
  authorize([SCOPES.INVOICES]),
  getInvoiceOrders
);

module.exports = router;
