# AtfroPigeon by Atfro — Communications Platform

AtfroPigeon is an enterprise-grade, high-volume email distribution and analytics platform built for the Atfro ecosystem. It is designed to deploy professional communication campaigns via secure SMTP infrastructure, providing full control, zero latency, and granular tracking.

## Features

- **Mass Distribution Engine**: Efficiently process and dispatch large-scale email distributions with controlled throughput.
- **Live HTML Preview**: Render and inspect your email templates in real-time before dispatching the campaign.
- **Test Dispatch**: Send isolated test emails to verify formatting and deliverability before bulk execution.
- **Granular Analytics**: Monitor engagement with precision tracking for open rates, clicks, and interactions.
- **Dynamic Personalization**: Sophisticated templating supports variable interpolation (e.g., `{{name}}`) for contextually relevant emails.
- **Intelligent Delivery Control**: Safely abort a running campaign mid-flight if you spot an error.
- **Global Suppression List**: Automatically injects CAN-SPAM compliant unsubscribe links and gracefully skips unsubscribed users in future campaigns.
- **Data Export**: Export complete campaign performance metrics and recipient statuses directly to CSV.
- **Deduplication**: Robust CSV parsing automatically removes duplicate email addresses before the campaign is initialized.

## Technology Stack

- **Frontend**: Next.js 16 (App Router), React 19, Vanilla CSS (Custom Design System)
- **Backend API**: Next.js Route Handlers
- **Database**: SQLite
- **ORM**: Prisma v7 with `@prisma/adapter-better-sqlite3`
- **Email Delivery**: Nodemailer + Gmail SMTP
- **Stream Processing**: Web Streams API (NDJSON)

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn
- A Gmail account with an App Password generated.

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository_url>
   cd Atfro-Email-Sender
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure the environment:**
   Create a `.env` file in the root directory and add the following variables:
   ```env
   # Your Gmail Address
   GMAIL_USER="your-email@gmail.com"
   
   # App Password (NOT your standard account password)
   GMAIL_APP_PASSWORD="xxxx xxxx xxxx xxxx"
   
   # The absolute path to the SQLite database
   DATABASE_URL="file:/absolute/path/to/Atfro-Email-Sender/prisma/dev.db"
   
   # Base URL for tracking pixels and links (required for accurate analytics)
   NEXT_PUBLIC_BASE_URL="http://localhost:3000"
   ```

4. **Initialize the Database:**
   ```bash
   npx prisma db push
   ```

5. **Start the Development Server:**
   ```bash
   npm run dev
   ```

6. Open your browser and navigate to [http://localhost:3000](http://localhost:3000).

## Usage Guide

1. **Dashboard Overview**: Access high-level metrics across all campaigns including total sent, average open rates, and recent performance.
2. **Launch Campaign**:
   - Navigate to the **Campaigns** tab.
   - Name your campaign and write a compelling subject line.
   - Upload a `.csv` file containing at least an `email` column (and optionally a `name` column).
   - Write your email content using the HTML editor. Use `{{name}}` for personalization.
   - View your email in the **Live Preview** pane.
   - Run a **Test Dispatch** to yourself.
   - Click **Execute Campaign** to start the distribution stream.
3. **Analytics**: Visit the **Analytics** tab to view historical performance. Click on any campaign row to access a detailed recipient breakdown and export the data to CSV.

## Project Architecture

- `/app`: Contains Next.js App Router pages and API endpoints.
  - `/api/send-bulk`: Handles the NDJSON stream for distributing emails.
  - `/api/track`: Endpoints for the tracking pixel and unsubscribe logic.
- `/lib`: Core platform utilities.
  - `email.js`: Nodemailer setup and tracking pixel injection.
  - `prisma.js`: Prisma v7 initialization using the `better-sqlite3` driver adapter.
  - `csv.js`: Secure CSV parsing logic.
- `/prisma`: Database schema and configuration.

## License

Copyright © 2026 Atfro Solutions. All rights reserved.
