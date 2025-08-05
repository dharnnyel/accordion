# Accordion Task

A minimal React + TypeScript + Vite project featuring a
themed FAQ accordion component. Includes Tailwind CSS for
styling and a theme toggle (light/dark/system) with
persistent user preference.

## Features

- React 19 + TypeScript
- Vite for fast development
- Tailwind CSS for utility-first styling
- FAQ accordion with smooth animations (Framer Motion)
- Theme toggle (light/dark/system) with localStorage
  persistence
- Responsive design

## Getting Started

### Install dependencies

```sh
npm install
```

### Start development server

```sh
npm run dev
```

### Build for production

```sh
npm run build
```

### Preview production build

```sh
npm run preview
```

## Project Structure

```
src/
  App.tsx              # Main app component
  components/          # Accordion, ThemeToggle, etc.
  hooks/               # useTheme custom hook
  data.ts              # FAQ and theme data
  index.css            # Tailwind and custom styles
  main.tsx             # Entry point
public/
  vite.svg             # Static assets
```

## Customization

- Add FAQ items in [`src/data.ts`](src/data.ts)
- Modify theme logic in
  [`src/hooks/useTheme.tsx`](src/hooks/useTheme.tsx)
- Update styles in [`src/index.css`](src/index.css)

##
