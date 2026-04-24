# Atfro Bulk Email Sender

A robust Node.js application for sending personalized bulk emails using Gmail SMTP and Nodemailer.

## Features
- **CSV Handling**: Automatically parses contacts from `data/contacts.csv`.
- **Personalization**: Dynamic placeholder injection (e.g., `{{name}}`).
- **Rate Limiting**: Configurable random delay between emails to prevent SMTP blocking.
- **Logging**: Detailed success/failure logs stored in `logs/logs.txt`.
- **Responsive HTML**: Clean, table-based email template provided.

## Prerequisites
- Node.js (v14+)
- A Gmail account with **2FA enabled**.
- A Gmail **App Password** ([How to create one](https://support.google.com/accounts/answer/185833)).

## Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Open `.env` and fill in your Gmail credentials:
   ```env
   GMAIL_USER=your-email@gmail.com
   GMAIL_APP_PASSWORD=your-xxxx-xxxx-xxxx-xxxx
   ```

3. **Prepare Contacts**:
   Edit `data/contacts.csv` with your recipient list.

4. **Customize Template**:
   Edit `templates/email.html` to change the email design. Use `{{field_name}}` to match CSV column headers.

## Usage
Run the application:
```bash
node index.js
```

## Folder Structure
- `data/`: Contains CSV contact files.
- `templates/`: HTML email templates.
- `services/`: Core logic for CSV and Email handling.
- `utils/`: Helper utilities for logging and timing.
- `logs/`: Application execution logs.

## Security Note
Never commit your `.env` file to version control. It contains sensitive credentials.
