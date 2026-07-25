# Page Pulse — AI-Powered Website Intelligence & Architecture Profiler

**Page Pulse** is a fullstack Next.js application designed to inspect web page architecture, performance metrics, document hierarchy, security compliance, and technical SEO in real-time. Built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Cheerio DOM parsing, and Framer Motion, it delivers sub-second server-side profiling wrapped in a soft, dreamy ambient light visual theme.

---

## Features

- **Instant Architectural Auditing**: Sub-second server-side URL fetching and DOM parsing.
- **Deep Metadata & Heading Inspection**: Extracts title tags, meta descriptions, OpenGraph attributes, H1 heading counts, canonical links, viewport tags, and document language.
- **Image & Asset Accessibility**: Identifies missing image `alt` attributes and lists missing src references.
- **Security & Protocol Checks**: Verifies HTTPS enforcement, response headers, and SSL certificate validity.
- **Performance Profiling**: Measures response times and approximate word counts.
- **Actionable Optimization Checklist**: Automatically generates health scores (0-100) and step-by-step recommendation lists.
- **Dedicated Error Page & Robust Error Handling**: Zero app crashes; returns structured JSON errors and automatically navigates to a centered pop-up modal on `/error` for any failure condition.
- **Interactive JSON Export**: Copy complete structured audit data with one click.
- **Automated Test Coverage**: Vitest suite validating happy paths, URL validation, non-HTML responses, HTTP status errors, and crash-free API guarantees.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5.7+
- **Styling**: Tailwind CSS v4, `@tailwindcss/postcss`
- **DOM Parser**: Cheerio 1.0
- **Animations**: Framer Motion 12
- **Icons**: Lucide React
- **Testing**: Vitest

---

## Installation & Setup

### Prerequisites

- Node.js 18.17+ (or Node.js 20+)
- npm 9+

### Steps

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/ishaa1224/PageAudit.git
   cd PageAudit
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

---

## Running Locally

### Development Server

Launch the Next.js development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

Build and test the production bundle:

```bash
npm run build
npm run start
```

### Running Automated Tests

Execute the automated test suite powered by Vitest:

```bash
npm test
```

---

## API Contract

### Endpoint: `POST /api/analyze` or `GET /api/analyze`

#### Request Payload (POST)
```json
{
  "url": "https://example.com"
}
```

#### Success Response (`200 OK`)
```json
{
  "http_status": 200,
  "response_time": 0.257,
  "page_title": "Example Domain",
  "meta_description": "No Description Found",
  "h1_count": 1,
  "images_missing_alt": [],
  "approximate_word_count": 42,
  "total_images_count": 0,
  "https_enabled": true,
  "total_links": 1,
  "language": "en",
  "canonical_tag_present": true,
  "viewport_meta_present": true,
  "url": "https://example.com",
  "final_url": "https://example.com"
}
```

#### Error Response (`400`, `403`, `404`, `502`, `504`)
```json
{
  "error": "NotFoundError",
  "title": "Page Not Found",
  "message": "The requested webpage could not be found. Please check the URL and try again."
}
```

---

## Error Handling

The application employs a multi-tiered error handling strategy ensuring the system **never crashes** or displays raw stack traces:

1. **Pre-flight & Server URL Validation**: Enforces valid `http://` / `https://` protocol and host names (`InvalidUrlError` 400).
2. **Network & Timeout Guards**: 10-second AbortController timeout maps to `TimeoutError` (504). Connection/DNS failures map to `ConnectionError` (502).
3. **SSL/TLS Verification**: Certificate failures map to `SSLError` (502).
4. **HTTP Status Code Mapping**: 404 maps to `NotFoundError`, 403 maps to `ForbiddenError`, and 500+ maps to `ServerError`.
5. **Content-Type Inspection**: Non-HTML resources (PDF, images, JSON) are rejected with `NonHtmlError` (400).
6. **Automatic UX Navigation**: Any API error automatically redirects the user to `/error?type=<ErrorKey>&url=<EncodedUrl>`, rendering a centered modal pop-up with actionable "Go Back" and "Try Again" buttons.

---

## Three Key Design Decisions

### 1. Unified Next.js App Router Architecture
- **Reasoning**: Consolidating frontend React components and backend HTML scraping into a single Next.js TypeScript repository eliminates cross-origin CORS complexity, reduces server proxy latency to near-zero, and allows shared type contracts (`types/analyzer.ts`).

### 2. Server-Side Cheerio Parsing over Headless Browsers
- **Reasoning**: Using `cheerio` with native Node `fetch` provides sub-second HTML parsing and minimal memory overhead compared to Puppeteer/Playwright, allowing instant profiling while comfortably fitting serverless/edge execution limits.

### 3. Automatic Error Route Navigation with Structured Errors
- **Reasoning**: Instead of keeping users on broken loading states or presenting technical error tracebacks, all backend failures return standard JSON errors (`{ error, title, message }`). The client intercepts these errors and redirects to a dedicated `/error` route with an interactive pop-up modal.

---

## Project Structure

```text
.
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts       # Next.js App Router API Route Handler
│   ├── error/
│   │   └── page.tsx           # Dedicated Error Page with pop-up modal
│   ├── globals.css            # Tailwind CSS v4 & theme variables
│   ├── layout.tsx             # Root layout with fonts & background glow
│   └── page.tsx               # Main Home page
├── components/
│   ├── analyzer/
│   │   ├── LoadingSkeleton.tsx # Shimmer loading experience
│   │   ├── ResultsLayout.tsx  # Audit report dashboard
│   │   └── UrlInput.tsx       # Centerpiece search bar
│   ├── layout/
│   │   ├── About.tsx          # Architecture section
│   │   ├── Features.tsx       # Capabilities section
│   │   ├── Footer.tsx         # Digital Heroes training task footer
│   │   ├── Hero.tsx           # Product-focused headline
│   │   └── Navbar.tsx         # Top minimal navigation
│   └── ui/
│       ├── BackgroundGlow.tsx # Ambient fluffy cloud background
│       ├── Card.tsx           # Soft off-white 24px cards
│       └── ScoreRing.tsx      # Playfair Display score counter
├── tests/
│   ├── errorHandling.test.ts # API Route error handling & crash tests
│   ├── parser.test.ts        # Cheerio HTML DOM parsing tests
│   └── urlValidation.test.ts # Pre-flight URL validation tests
├── types/
│   └── analyzer.ts            # TypeScript interfaces
├── next.config.ts             # Next.js configuration
├── package.json               # Project manifest & scripts
├── postcss.config.mjs         # Tailwind PostCSS configuration
├── tsconfig.json              # TypeScript compiler configuration
└── README.md                  # Project documentation
```

---

## Future Improvements

1. **Lighthouse Core Web Vitals Integration**: Incorporate real-user performance metrics (LCP, CLS, INP) via Google PageSpeed Insights API.
2. **PDF Report Export**: Generate downloadable, branded PDF audit reports for client presentations.
3. **Historical Audit Comparison**: Store past domain analyses in a database (e.g., PostgreSQL / Prisma) to track SEO improvements over time.
4. **Sitemap Crawler**: Expand single-page analysis into a multi-page site crawler.

---

*Built for [Digital Heroes](https://digitalheroesco.com) Training Task.*
