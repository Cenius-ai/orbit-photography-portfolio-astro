/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        card: 'var(--card)',
        ring: 'var(--ring)',
        muted: 'var(--muted)',
        accent: 'var(--accent)',
        border: 'var(--border)',
        primary: 'var(--primary)',
        'on-accent': 'var(--on-accent)',
        secondary: 'var(--secondary)',
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        'on-primary': 'var(--on-primary)',
        destructive: 'var(--destructive)',
        'on-secondary': 'var(--on-secondary)',
        'on-destructive': 'var(--on-destructive)',
        'card-foreground': 'var(--card-foreground)',
        'muted-foreground': 'var(--muted-foreground)',
      },
      fontFamily: {
        heading: ['"Abril Fatface"', 'serif'],
        body: ['Lora', 'serif'],
      },
      letterSpacing: {
        'label-wide': '0.2em',
      },
      transitionDuration: {
        '400': '400ms',
        '500': '500ms',
        '600': '600ms',
      },
      borderRadius: {
        'none': '0',
      },
    },
  },
  plugins: [],
};
