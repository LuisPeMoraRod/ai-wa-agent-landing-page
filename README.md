# Fito AI - Landing Page

A modern Next.js landing page for Fito AI, built with TypeScript, Tailwind CSS, and shadcn/ui components.

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed on your machine:

- [Node.js](https://nodejs.org/) (version 18 or higher)
- [pnpm](https://pnpm.io/) (recommended package manager)

If you don't have pnpm installed, you can install it globally:

```bash
npm install -g pnpm
```

### Installation

1. **Clone the repository** (if not already done):

   ```bash
   git clone git@github.com:LuisPeMoraRod/dry-tech-systems.git
   cd dry-tech-systems
   ```

2. **Install dependencies** using pnpm:
   ```bash
   pnpm install
   ```

## 🛠️ Local Development

### Running the Development Server

Start the development server:

```bash
pnpm dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

### Other Available Scripts

- **Build for production:**

  ```bash
  pnpm build
  ```

- **Start production server locally:**

  ```bash
  pnpm start
  ```

- **Run linting:**

  ```bash
  pnpm lint
  ```

- **Deploy to Vercel:**
  ```bash
  pnpm deploy
  ```

## 🚀 Deployment to Vercel

This project is optimized for deployment on [Vercel](https://vercel.com/). You have several options:

### Option 1: Deploy via Vercel CLI (Recommended)

1. **Install Vercel CLI** (if not already installed):

   ```bash
   pnpm add -g vercel
   ```

2. **Login to Vercel:**

   ```bash
   vercel login
   ```

3. **Deploy to production:**

   ```bash
   pnpm deploy
   ```

   Or directly:

   ```bash
   vercel --prod
   ```

### Vercel Configuration

The project includes a `vercel.json` file that ensures Vercel uses pnpm as the package manager:

```json
{
  "buildCommand": "pnpm build",
  "installCommand": "pnpm install"
}
```

## 🛠️ Built With

- **[Next.js 14](https://nextjs.org/)** - React framework
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[shadcn/ui](https://ui.shadcn.com/)** - Re-usable components
- **[Radix UI](https://www.radix-ui.com/)** - Unstyled, accessible UI primitives
- **[Lucide React](https://lucide.dev/)** - Beautiful icons
- **[Framer Motion](https://www.framer.com/motion/)** - Animation library

## 📝 Additional Notes

- The project uses **pnpm** as the package manager for faster installs and better disk usage
- **ESLint** and **TypeScript** errors are currently ignored during builds (configured in `next.config.js`)
- Images are unoptimized for easier deployment (can be changed in production)

## 📄 License

This project is private and proprietary.
