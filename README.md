# pplx-cli Landing Page

A beautiful, developer-friendly landing page for pplx-cli built with Next.js 14, showcasing the powerful RAG (Retrieval Augmented Generation) capabilities of the CLI tool.

## Features

- **Modern Stack**: Built with Next.js 14, TypeScript, and Tailwind CSS
- **Developer-Friendly Design**: Light color palette optimized for developers
- **Custom Typography**: PT Sans Narrow for headings, Inter for body text
- **Static Export**: Optimized for GitHub Pages deployment
- **Responsive Design**: Mobile-first approach with smooth animations
- **Performance Optimized**: Static site generation with excellent Core Web Vitals

## Getting Started

### Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Deploy to GitHub Pages
npm run deploy
```

Open [http://localhost:3000](http://localhost:3000) to view the site in development.

### Deployment

The site is configured for automatic deployment to GitHub Pages via GitHub Actions. Simply push to the `main` branch and the site will be built and deployed automatically.

## Project Structure

```
src/
├── app/                 # Next.js app directory
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   └── sections/       # Page sections
├── data/               # Site configuration and data
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
└── styles/             # Additional styles
```

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS v4
- **Typography**: PT Sans Narrow, Inter, JetBrains Mono
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Deployment**: GitHub Pages with GitHub Actions

## Configuration

The site configuration is managed in `src/data/site-config.ts`. Update this file to customize:

- Site title and description
- GitHub repository URL
- Author information
- Navigation items

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test the build with `npm run build`
5. Submit a pull request

## License

This project is licensed under the MIT License.
