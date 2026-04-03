<div align="center">

  <!-- 
    ════════════════════════════════════════════════════════════
                    SYSTEM INITIALIZATION SEQUENCE
    ════════════════════════════════════════════════════════════
    PROFILE: ALLAN MOX 
    STATUS: ACTIVE | DEPLOYMENT ENGINEER
    THEME: NEO-MATRIX | BONGO TECH ECOSYSTEM
    ════════════════════════════════════════════════════════════
  -->

  <!-- 🚀 ANIMATED TERMINAL HEADER -->
   <a href="https://git.io/typing-svg">
    <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=500&size=32&duration=2000&pause=800&color=00FF9D&center=true&vCenter=true&width=600&height=70&lines=ALLANMOX;Full+Stack+%7C+Deployment+Engineer;IT+Solutions+Architect;Bongo+Tech+%E2%80%A2+Global+Scale" 
         alt="Typing SVG: ALLANMOX – Full Stack | Deployment | Bongo Tech" />
  </a>

  <!-- 
    ████████████████████████████████████████████████████████████
    DYNAMIC CONTRIBUTION VISUALIZATION - PRODUCTION STREAMS
    ████████████████████████████████████████████████████████████
  -->
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/platane/platane/output/github-contribution-grid-snake-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/platane/platane/output/github-contribution-grid-snake.svg">
    <img width="100%" alt="GitHub contribution grid snake animation - visualizing deployment activity streams" src="https://raw.githubusercontent.com/platane/platane/output/github-contribution-grid-snake.svg">
  </picture>
  
  <!-- System status indicator -->
  <table>
    <tr>
      <td align="center">
        <code>⚡ PRODUCTION STREAMS: ACTIVE</code>
      </td>
      <td align="center">
        <code> DEPLOYMENT PIPELINE: OPTIMAL</code>
      </td>
      <td align="center">
        <code> BONGO TECH: SCALING</code>
      </td>
    </tr>
  </table>

  <br>

  <!-- 
    📱 SOCIAL PRESENCE MATRIX 
    High-visibility badges with enhanced styling
  -->
  <table>
    <tr>
      <td align="center">
        <a href="https://www.tiktok.com/@allan_tech441?_r=1&_t=ZS-93qwaaCjqE8">
          <img src="https://img.shields.io/badge/TikTok-@allan__tech-000000?style=for-the-badge&logo=tiktok&logoColor=white&labelColor=0a0a0a" alt="TikTok: @allan_tech" />
        </a>
      </td>
      <td align="center">
        <a href="https://youtube.com/@allantech441?si=cs67y5PrnnXHm7iz">
          <img src="https://img.shields.io/badge/YouTube-@allantech441-FF0000?style=for-the-badge&logo=youtube&logoColor=white&labelColor=cc0000" alt="YouTube: @allantech441" />
        </a>
      </td>
      <td align="center">
        <a href="https://www.instagram.com/alanmox8?igsh=MXQ3a3hlaWF5NTBzdw==">
          <img src="https://img.shields.io/badge/Instagram-@alanmox8-E4405F?style=for-the-badge&logo=instagram&logoColor=white&labelColor=d43f5a" alt="Instagram: @alanmox8" />
        </a>
      </td>
    </tr>
  </table>

</div>



# ALLANTECH Authentication System

Complete full-stack authentication starter with:

- Express + MySQL backend
- Next.js frontend
- Email verification
- Forgot password and reset password flow
- JWT login response



## Backend Features

- `POST /api/auth/signup`
  Creates a user, hashes the password, stores a hashed verification token, and sends a verification email.
- `GET /api/auth/verify-email?token=...`
  Verifies the email address and clears the verification token.
- `POST /api/auth/login`
  Checks credentials, blocks unverified users, and returns a JWT on success.
- `POST /api/auth/forgot-password`
  Generates a hashed reset token with a 30-minute expiry and emails the reset link.
- `POST /api/auth/reset-password`
  Validates the reset token, updates the hashed password, and clears reset fields.

## Database Schema

The SQL schema lives in [backend/sql/schema.sql](/home/allanmox/ALLANMOX/PROJECT/Email-verification-allanmox/backend/sql/schema.sql).

```sql
CREATE DATABASE IF NOT EXISTS `allantech_auth`;
USE `allantech_auth`;

CREATE TABLE IF NOT EXISTS `users` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(100) NOT NULL,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `is_verified` BOOLEAN NOT NULL DEFAULT false,
  `verification_token` VARCHAR(255) DEFAULT NULL,
  `reset_token` VARCHAR(255) DEFAULT NULL,
  `reset_token_expiry` DATETIME DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Environment Files

Backend example: [backend/.env.example](/home/allanmox/ALLANMOX/PROJECT/Email-verification-allanmox/backend/.env.example)

```env
PORT=5000
CLIENT_URL=http://localhost:3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=allantech_auth
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-email-app-password
EMAIL_FROM="ALLANTECH <no-reply@allantech.local>"
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d
```

Frontend example: [frontend/.env.local.example](/home/allanmox/ALLANMOX/PROJECT/Email-verification-allanmox/frontend/.env.local.example)

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
```

## Setup Instructions

### 1. Install backend dependencies

```bash
cd backend
npm install
```

### 2. Configure backend email credentials

Edit [backend/.env](/home/allanmox/ALLANMOX/PROJECT/Email-verification-allanmox/backend/.env) with your SMTP account details.

For Gmail, use:

- `EMAIL_HOST=smtp.gmail.com`
- `EMAIL_PORT=587`
- `EMAIL_SECURE=false`
- `EMAIL_USER=your-gmail-address`
- `EMAIL_PASS=your-google-app-password`

### 3. Create the database and `users` table

Option A:

```bash
cd backend
npm run db:setup
```

Option B:

Run the SQL manually from [backend/sql/schema.sql](/home/allanmox/ALLANMOX/PROJECT/Email-verification-allanmox/backend/sql/schema.sql).

### 4. Start the backend server

```bash
cd backend
npm run dev
```

The API will run on `http://localhost:5000`.

### 5. Install frontend dependencies

```bash
cd frontend
npm install
```

### 6. Configure frontend API URL

Create `frontend/.env.local` from the example file:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
```

### 7. Start the frontend

```bash
cd frontend
npm run dev
```

The UI will run on `http://localhost:3000`.

## Frontend Pages

- `/signup`
- `/login`
- `/forgot-password`
- `/reset-password?token=...`
- `/verify-email?token=...`

## Security Notes

- Passwords are hashed with `bcryptjs`.
- Verification and reset tokens are stored as SHA-256 hashes, not raw values.
- Reset tokens expire after 30 minutes.
- Login is blocked until the account is verified.

## Main Files

- Backend entry: [backend/app.js](/home/allanmox/ALLANMOX/PROJECT/Email-verification-allanmox/backend/app.js)
- Auth controller: [backend/controllers/authController.js](/home/allanmox/ALLANMOX/PROJECT/Email-verification-allanmox/backend/controllers/authController.js)
- Database model: [backend/models/userModel.js](/home/allanmox/ALLANMOX/PROJECT/Email-verification-allanmox/backend/models/userModel.js)
- Frontend signup page: [frontend/app/signup/page.js](/home/allanmox/ALLANMOX/PROJECT/Email-verification-allanmox/frontend/app/signup/page.js)
- Frontend login page: [frontend/app/login/page.js](/home/allanmox/ALLANMOX/PROJECT/Email-verification-allanmox/frontend/app/login/page.js)

## Notes

- The repository now includes a ready-to-edit [backend/.env](/home/allanmox/ALLANMOX/PROJECT/Email-verification-allanmox/backend/.env) using the MySQL credentials you provided.
- Replace the placeholder email credentials before testing email delivery.
