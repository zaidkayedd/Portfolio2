# Portfolio Website Template

A modern, elegant portfolio website template built with Next.js, TypeScript, and Tailwind CSS. Features a dark theme with beautiful glow effects and responsive design.

## Features

- 🌙 **Dark Mode Only**: Modern dark theme with elegant glow effects
- ✨ **Modern Design**: Clean, minimal design with purple/indigo accent colors
- 📱 **Responsive**: Mobile-first responsive design
- ⚡ **Fast**: Built with Next.js 15 and optimized for performance
- 🎨 **Beautiful UI**: Custom animations, hover effects, and transitions
- 📧 **Contact Form**: Functional contact form with validation
- 🔍 **Project Filtering**: Search and filter projects by technology
- 📊 **Skills Display**: Visual skill bars and progress indicators

## Pages

- **Home**: Hero section, featured projects, and call-to-action
- **About**: Personal information, skills, experience, and education
- **Projects**: Portfolio grid with search and filtering capabilities
- **Contact**: Contact form and information

## Technologies Used

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom utility classes
- **UI Components**: shadcn/ui component library
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono

## Custom Features

### Glow Effects
- Custom CSS utility classes for glow effects
- Gradient backgrounds and borders
- Animated hover states

### Animations
- Fade-in animations
- Slide-in animations
- Floating elements
- Smooth transitions

### Data Management
- Centralized data in `src/data/portfolio.ts`
- Easy to customize content
- TypeScript interfaces for type safety

## Getting Started

1. Clone the repository
2. Install dependencies:
   \`\`\`bash
   bun install
   \`\`\`
3. Run the development server:
   \`\`\`bash
   bun run dev
   \`\`\`
4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

### Personal Information
Edit `src/data/portfolio.ts` to update:
- Personal details (name, title, bio)
- Social media links
- Contact information
- Skills and experience
- Projects portfolio

### Styling
- Colors and themes are defined in `src/app/globals.css`
- Custom utility classes for glow effects
- Responsive breakpoints using Tailwind CSS

### Adding New Projects
Add projects to the `projects` array in `src/data/portfolio.ts`:
\`\`\`typescript
{
  id: unique_id,
  title: "Project Title",
  description: "Project description",
  image: "/api/placeholder/600/400",
  technologies: ["Tech1", "Tech2"],
  features: ["Feature 1", "Feature 2"],
  liveUrl: "https://demo-url.com",
  githubUrl: "https://github.com/user/repo",
  featured: true/false
}
\`\`\`

## Build & Deploy

### Build for Production
\`\`\`bash
bun run build
\`\`\`

### Lint Code
\`\`\`bash
bun run lint
\`\`\`

## Project Structure

\`\`\`
src/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── projects/
│   │   └── page.tsx
│   ├── api/
│   │   └── placeholder/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   ├── Navigation.tsx
│   └── Footer.tsx
└── data/
    └── portfolio.ts
\`\`\`

## License

This template is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS