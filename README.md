# The Grand Crest – Guest App

A modern cabin booking web application where guests can sign in using Google or email, browse and book cabins for selected dates, manage their profile, and view, edit, or cancel their reservations. Built with **Next.js** and **Tailwind CSS**, it integrates with [The Grand Crest API](https://the-grand-crest-api.onrender.com/api/v1) to provide a secure and seamless end-to-end booking experience.

---

## Features

- 🔐 **Authentication** — Sign in with Google or email/password
- 🏕️ **Cabin Browsing** — Explore available cabins with pricing and details
- 📅 **Cabin Booking** — Reserve cabins for selected dates with breakfast options
- 📋 **Reservation Management** — View, edit, or cancel existing bookings
- 👤 **Profile Management** — Update personal account information
- 🔒 **Protected Routes** — Middleware-based route protection for authenticated users

---

## Tech Stack

| Technology                               | Purpose                                  |
| ---------------------------------------- | ---------------------------------------- |
| [Next.js](https://nextjs.org/)           | React framework with App Router & SSR    |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling                    |
| JavaScript (ES6+)                        | Application logic                        |
| Next.js Middleware                       | Route protection & authentication guards |
| The Grand Crest API                      | Backend REST service                     |

---

## Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm**, **yarn**, **pnpm**, or **bun**

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/nishant7360/the-grand-crest-guest-app.git
   cd the-grand-crest-guest-app
   ```

2. **Install dependencies:**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables:**

   Create a `.env.local` file in the root directory and add the following:

   ```env
   NEXT_PUBLIC_API_URL=https://the-grand-crest-api.onrender.com/api/v1
   NEXTAUTH_SECRET=your_nextauth_secret
   NEXTAUTH_URL=http://localhost:3000
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   ```

4. **Run the development server:**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
the-grand-crest-guest-app/
├── app/                    # Next.js App Router pages and layouts
├── public/                 # Static assets (images, icons, etc.)
├── middleware.js           # Route protection middleware
├── next.config.mjs         # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── jsconfig.json           # JS path aliases
├── postcss.config.mjs      # PostCSS configuration
└── package.json            # Project dependencies and scripts
```

---

## Available Scripts

| Script          | Description                                      |
| --------------- | ------------------------------------------------ |
| `npm run dev`   | Start the development server at `localhost:3000` |
| `npm run build` | Build the application for production             |
| `npm run start` | Start the production server                      |
| `npm run lint`  | Run ESLint to check for code issues              |

---

## API Integration

This app connects to **The Grand Crest API** for all data operations:

- **Base URL:** `https://the-grand-crest-api.onrender.com/api/v1`
- **Authentication:** JWT Bearer Token (managed via session after login)
- **Key resources used:** `/guests`, `/cabins`, `/bookings`

Refer to the [API documentation](https://the-grand-crest-api.onrender.com) for full endpoint details.

---

## Deployment

The easiest way to deploy this app is via [Vercel](https://vercel.com), the platform built by the creators of Next.js.

1. Push your code to GitHub.
2. Import the repository on [vercel.com/new](https://vercel.com/new).
3. Add your environment variables in the Vercel dashboard.
4. Deploy!

For other deployment options, refer to the [Next.js deployment documentation](https://nextjs.org/docs/deployment).

---

## Contributing

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature-name`
3. Make your changes and commit: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

---

## License

This project is open source. Feel free to use and modify it as needed.
