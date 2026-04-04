CREATE DATABASE IF NOT EXISTS `allantech_auth`;
USE `allantech_auth`;

CREATE TABLE IF NOT EXISTS `users` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(100) NOT NULL,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `is_verified` BOOLEAN NOT NULL DEFAULT false,
  `verification_token` VARCHAR(255) DEFAULT NULL,
  `login_code` VARCHAR(255) DEFAULT NULL,
  `login_code_expiry` DATETIME DEFAULT NULL,
  `reset_token` VARCHAR(255) DEFAULT NULL,
  `reset_token_expiry` DATETIME DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
