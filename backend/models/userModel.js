const pool = require("../config/db");

const findByEmail = async (email) => {
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ? LIMIT 1", [
    email,
  ]);
  return rows[0] || null;
};

const createUser = async ({
  username,
  email,
  passwordHash,
  verificationTokenHash,
}) => {
  const [result] = await pool.query(
    `INSERT INTO users
      (username, email, password, is_verified, verification_token)
     VALUES (?, ?, ?, false, ?)`,
    [username, email, passwordHash, verificationTokenHash]
  );

  return result.insertId;
};

const findByVerificationToken = async (tokenHash) => {
  const [rows] = await pool.query(
    "SELECT * FROM users WHERE verification_token = ? AND is_verified = false LIMIT 1",
    [tokenHash]
  );
  return rows[0] || null;
};

const markEmailAsVerified = async (userId) => {
  await pool.query(
    `UPDATE users
     SET is_verified = true, verification_token = NULL
     WHERE id = ?`,
    [userId]
  );
};

const savePasswordResetToken = async (userId, resetTokenHash, resetTokenExpiry) => {
  await pool.query(
    `UPDATE users
     SET reset_token = ?, reset_token_expiry = ?
     WHERE id = ?`,
    [resetTokenHash, resetTokenExpiry, userId]
  );
};

const saveLoginVerificationCode = async (
  userId,
  loginCodeHash,
  loginCodeExpiry
) => {
  await pool.query(
    `UPDATE users
     SET login_code = ?, login_code_expiry = ?
     WHERE id = ?`,
    [loginCodeHash, loginCodeExpiry, userId]
  );
};

const findByLoginVerificationCode = async (email, loginCodeHash) => {
  const [rows] = await pool.query(
    `SELECT * FROM users
     WHERE email = ?
       AND login_code = ?
       AND login_code_expiry IS NOT NULL
       AND login_code_expiry > NOW()
     LIMIT 1`,
    [email, loginCodeHash]
  );

  return rows[0] || null;
};

const clearLoginVerificationCode = async (userId) => {
  await pool.query(
    `UPDATE users
     SET login_code = NULL, login_code_expiry = NULL
     WHERE id = ?`,
    [userId]
  );
};

const findByResetToken = async (tokenHash) => {
  const [rows] = await pool.query(
    `SELECT * FROM users
     WHERE reset_token = ?
       AND reset_token_expiry IS NOT NULL
       AND reset_token_expiry > NOW()
     LIMIT 1`,
    [tokenHash]
  );
  return rows[0] || null;
};

const updatePassword = async (userId, passwordHash) => {
  await pool.query(
    `UPDATE users
     SET password = ?, reset_token = NULL, reset_token_expiry = NULL
     WHERE id = ?`,
    [passwordHash, userId]
  );
};

module.exports = {
  findByEmail,
  createUser,
  findByVerificationToken,
  markEmailAsVerified,
  savePasswordResetToken,
  saveLoginVerificationCode,
  findByLoginVerificationCode,
  clearLoginVerificationCode,
  findByResetToken,
  updatePassword,
};
