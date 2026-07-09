# AI-Powered CSV Importer

An intelligent Full-Stack web application that extracts CRM lead information from any valid CSV format. This project uses generative AI to intelligently map available fields into a predefined CRM format, regardless of varying column names, structures, or layouts.

## Features

- **Intelligent Field Mapping**: Extracts fields accurately using AI (powered by Google Gemini).
- **Drag & Drop Upload**: A beautiful, responsive interface for uploading CSV files.
- **CSV Preview**: Live preview of uploaded CSVs in a stunning table with horizontal/vertical scrolling.
- **Batch Processing**: Processes records in batches to handle API limits efficiently.
- **Visual Results**: Displays a clear breakdown of successfully imported vs. skipped records.
- **Smart Filtering**: Automatically skips records missing both an email address and a mobile number.

## Tech Stack

- **Frontend**: Next.js (App Router), Tailwind CSS, shadcn/ui
- **Backend**: Node.js, Express, TypeScript
- **Database**: SQLite (via Prisma ORM)
- **AI Integration**: Google Gemini (`@google/genai`)

## Architecture & Design Patterns

- **Strategy Pattern**: The AI extraction logic is abstracted behind the `AiExtractionStrategy` interface, allowing you to easily swap Gemini for OpenAI or Claude.
- **Normalized LLD Schemas**: 
  - **Many-to-One**: `Lead` -> `Company`
  - **One-to-One**: `Lead` -> `Address`
  - **Many-to-Many**: `Lead` -> `Tag` (via `LeadTagMapping`)
- **S.O.L.I.D. Principles**: Separation of concerns between Controllers, Services, Repositories, and the AI Strategy.

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm
- Google Gemini API Key

### 1. Backend Setup

1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up Environment Variables:
   Create a `.env` file in the `server` directory and add your Gemini API Key.
   ```env
   DATABASE_URL="file:./dev.db"
   GEMINI_API_KEY="your-api-key-here"
   ```
4. Setup Database (Prisma):
   ```bash
   npx prisma db push
   npx prisma generate
   ```
5. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The backend will run on `http://localhost:5000`*

### 2. Frontend Setup

1. Open a new terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *The frontend will run on `http://localhost:3000`*

---

## Usage

1. Open `http://localhost:3000` in your browser.
2. Drag and drop any raw CSV containing lead information (e.g., a Facebook Ads export, manual spreadsheet, etc.).
3. Preview the parsed rows in the table.
4. Click **Confirm Import** to send the batches to the AI for processing.
5. Review the imported vs. skipped results on the next screen.

## Project Structure

- `/client` - Next.js Frontend Application
- `/server/src/controllers` - Request handlers
- `/server/src/services` - Business logic and AI extraction coordination
- `/server/src/services/ai` - Strategy pattern implementations (e.g., `GeminiExtractionStrategy.ts`)
- `/server/src/repositories` - Database abstraction and complex LLD relational inserts
- `/server/prisma` - Database schema

---
*Built as an assignment for GrowEasy.*
