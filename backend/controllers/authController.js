const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const userModel = require("../models/userModel");
const { createRandomToken, hashToken } = require("../utils/token");
const {
  buildVerificationEmail,
  buildPasswordResetEmail,
} = require("../utils/emailTemplates");
const { sendMail } = require("../config/mailer");

const sanitizeUser = (user) => ({
  id: user.id,
  username: user.username,
  email: user.email,
  isVerified: Boolean(user.is_verified),
  createdAt: user.created_at,
});

const signJwt = (user) =>
  jwt.sign(
    {
      sub: user.id,
      email: user.email,
      username: user.username,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
  );

const validateAuthPayload = ({ username, email, password }, requireUsername) => {
  if (requireUsername && !username?.trim()) {
    return "Username is required.";
  }

  if (!email?.trim()) {
    return "Email is required.";
  }

  if (!password || password.length < 8) {
    return "Password must be at least 8 characters long.";
  }

  return null;
};

const signup = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    const validationError = validateAuthPayload(
      { username, email, password },
      true
    );

    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const existingUser = await userModel.findByEmail(email);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const verificationToken = createRandomToken();
    const verificationTokenHash = hashToken(verificationToken);

    const userId = await userModel.createUser({
      username: username.trim(),
      email: email.trim().toLowerCase(),
      passwordHash,
      verificationTokenHash,
    });

    const verificationUrl = `${process.env.CLIENT_URL}/verify-email?token=${verificationToken}`;
    const emailContent = buildVerificationEmail({
      username: username.trim(),
      verificationUrl,
    });

    await sendMail({
      to: email.trim().toLowerCase(),
      subject: "Verify your ALLANTECH account",
      html: emailContent.html,
      text: emailContent.text,
    });

    return res.status(201).json({
      success: true,
      message:
        "Account created successfully. Please check your email to verify your account.",
      data: {
        userId,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.query;

    if (!token) {
      return res
        .status(400)
        .json({ success: false, message: "Verification token is required." });
    }

    const tokenHash = hashToken(token);
    const user = await userModel.findByVerificationToken(tokenHash);

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "This verification link is invalid or has already been used.",
      });
    }

    await userModel.markEmailAsVerified(user.id);

    return res.status(200).json({
      success: true,
      message: "Email verified successfully. You can now sign in.",
    });
  } catch (error) {
    return next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const validationError = validateAuthPayload({ email, password }, false);

    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const user = await userModel.findByEmail(email.trim().toLowerCase());

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password." });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password." });
    }

    if (!user.is_verified) {
      return res.status(403).json({
        success: false,
        message: "Please verify your email before logging in.",
      });
    }

    const token = signJwt(user);

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      data: {
        token,
        user: sanitizeUser(user),
      },
    });
  } catch (error) {
    return next(error);
  }
};

const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email?.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Email is required." });
    }

    const user = await userModel.findByEmail(email.trim().toLowerCase());

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Email not found. Check your email address or sign up.",
      });
    }

    const resetToken = createRandomToken();
    const resetTokenHash = hashToken(resetToken);
    const expiryDate = new Date(Date.now() + 1000 * 60 * 30);

    await userModel.savePasswordResetToken(user.id, resetTokenHash, expiryDate);

    const resetUrl = `${process.env.CLIENT_URL}/reset-password?token=${resetToken}`;
    const emailContent = buildPasswordResetEmail({
      username: user.username,
      resetUrl,
    });

    await sendMail({
      to: user.email,
      subject: "Reset your ALLANTECH password",
      html: emailContent.html,
      text: emailContent.text,
    });

    return res.status(200).json({
      success: true,
      message: "We sent a password reset link to your email.",
    });
  } catch (error) {
    return next(error);
  }
};

const resetPassword = async (req, res, next) => {
  try {
    const { token, password } = req.body;

    if (!token) {
      return res
        .status(400)
        .json({ success: false, message: "Reset token is required." });
    }

    if (!password || password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "New password must be at least 8 characters long.",
      });
    }

    const tokenHash = hashToken(token);
    const user = await userModel.findByResetToken(tokenHash);

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "This reset link is invalid or has expired.",
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    await userModel.updatePassword(user.id, passwordHash);

    return res.status(200).json({
      success: true,
      message: "Password reset successful. You can now log in.",
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  signup,
  verifyEmail,
  login,
  forgotPassword,
  resetPassword,
};
