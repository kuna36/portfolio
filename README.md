# Kunal — Portfolio Website

A dark, cinematic personal portfolio built with React + TypeScript + Tailwind CSS v4.

## Stack

- **React 18** + **TypeScript**
- **Vite** — blazing fast build tool
- **Tailwind CSS v4** — utility-first styling
- **Framer Motion** — smooth animations
- **React Router v6** — client-side routing

## Setup

```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
npm run preview
```

## Customise

| What to change          | File                                          |
|-------------------------|-----------------------------------------------|
| Your name / hero text   | `src/App.tsx`                                 |
| Welcome screen badge    | `src/components/WelcomeScreen.tsx`            |
| Skills section text     | `src/components/DeveloperSection.tsx`         |
| Projects & tech stack   | `src/components/Showcase.tsx`                 |
| Contact form / socials  | `src/components/ContactSection.tsx`           |
| Resume / About page     | `src/pages/About.tsx`                         |
| Colors / fonts          | `src/styles.css`                              |

## Personalise Before Deploying

1. Update your GitHub link throughout (search `github.com/kunal`)
2. Set your WhatsApp number in `ContactSection.tsx` → `const phone = "91XXXXXXXXXX"`
3. Update your email in `ContactSection.tsx` and `About.tsx`
4. Add your real project thumbnails/screenshots if you have them
5. Add a `public/favicon.ico` with your own icon

## Deploy

Deploy to [Vercel](https://vercel.com) with zero config — just connect your GitHub repo.
