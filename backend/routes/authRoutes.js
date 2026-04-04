const express = require("express");
const {
  signup,
  verifyEmail,
  login,
  verifyLoginCode,
  resendLoginCode,
  forgotPassword,
  resetPassword,
} = require("../controllers/authController");

const router = express.Router();

router.post("/signup", signup);
router.get("/verify-email", verifyEmail);
router.post("/login", login);
router.post("/login/verify-code", verifyLoginCode);
router.post("/login/resend-code", resendLoginCode);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

module.exports = router;
