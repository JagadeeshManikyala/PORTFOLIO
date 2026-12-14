# Nityaranjan Nayak - Developer Portfolio

A modern, high-performance personal portfolio for **Nityaranjan Nayak**, a Full-Stack Java & Mobile Developer building thoughtful healthcare and people-focused digital products. 

This portfolio showcases professional experience, handpicked projects, a detailed skills matrix, and educational background, featuring smooth micro-animations, a custom aesthetic design, and full responsive support.

## 🚀 Technologies Used

This project is built using a bleeding-edge modern web stack:

- **Framework:** [React 19](https://react.dev/) + [TanStack Start](https://tanstack.com/start/latest) (for routing, SSR, and seamless data fetching)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) alongside custom utility Vanilla CSS (`src/styles.css`) for advanced gradient masks and animations.
- **UI Components:** [Radix UI](https://www.radix-ui.com/) primitives (via shadcn-ui pattern) for accessible interactive elements.
- **Icons:** [Lucide React](https://lucide.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)

## 📂 Project Structure

- `src/components/` - Reusable UI components including the main `PortfolioShell` layout, icons, and UI primitives.
- `src/routes/` - File-based routing handled by TanStack Router (e.g., `index.tsx` for the home page, `projects.tsx`, `about.tsx`).
- `src/lib/portfolio.ts` - The central configuration file. **All portfolio data (bio, skills, projects, experience) is managed here.** Update this file to change the content across the site.
- `src/styles.css` - Core design system, variables, animations, and complex layout styling.
- `public/` - Static assets including the portrait image (`nityaranjan-portrait.jpeg`), the resume (`Nityaranjan_Nayak.pdf`), and fonts.

## 🛠️ Local Development

To run this project locally, you will need [Node.js](https://nodejs.org/) installed on your machine.

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone <this-repository-url>
   cd <repository-name>
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **View the site:**
   Open your browser and navigate to the localhost URL provided in your terminal (usually `http://localhost:5173` or `http://localhost:8080`).

## 📝 How to Update Your Content

- **Text & Data:** Open `src/lib/portfolio.ts` to easily edit your email, phone number, social links, project details, and job experience without touching the UI code.
- **Resume:** Replace `public/Nityaranjan_Nayak.pdf` with your newest PDF to update the download link automatically.
- **Profile Picture:** Replace `public/nityaranjan-portrait.jpeg` with a new image of the same name to update your headshot.
