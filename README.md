# Sendr 🚀

Sendr is a premium, high-performance bulk email platform built with **Next.js**. It allows you to send personalized emails using Gmail's SMTP without relying on expensive third-party services like SendGrid or Mailgun.

![Sendr Dashboard](https://raw.githubusercontent.com/sidhantpande/Sendr/main/public/screenshot.png) *(Placeholder for screenshot)*

## ✨ Features

- **High-Fidelity UI**: Premium dark mode with glassmorphic aesthetics.
- **Real-Time Monitoring**: Streamed progress updates and logs via NDJSON.
- **Smart Personalization**: Inject dynamic fields like `{{name}}` from your CSV directly into HTML templates.
- **Safety First**: Random jitter delays (2-5s) to stay within SMTP safety limits and prevent spam flags.
- **Zero Dependencies**: Uses your standard Gmail account with App Passwords.

## 🛠️ Tech Stack

- **Framework**: Next.js (App Router)
- **Styling**: Vanilla CSS (Premium Design System)
- **Logic**: Node.js, Nodemailer, CSV Parser
- **Streaming**: Web Streams API for real-time progress

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18.x or later.
- A Gmail account with **2FA enabled**.
- An **App Password** ([Guide](https://support.google.com/accounts/answer/185833)).

### 2. Installation
```bash
git clone https://github.com/sidhantpande/Sendr.git
cd Sendr
npm install
```

### 3. Configuration
Rename `.env.example` (or edit existing `.env`) and fill in your credentials:
```env
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=xxxx-xxxx-xxxx-xxxx
```

### 4. Development
Run the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see the dashboard.

## 📁 Project Structure
- `app/`: Next.js frontend and API routes.
- `lib/`: Core logic for emailing, parsing, and logging.
- `public/`: Static assets.
- `logs/`: Server-side execution logs.

## 🛡️ Security
Sendr handles all processing on your server. Your credentials and contact lists never leave your infrastructure.

---
Built with ❤️ by [Atfro](https://atfro.com)
