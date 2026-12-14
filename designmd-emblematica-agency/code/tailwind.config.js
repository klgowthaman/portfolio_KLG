// Tailwind CSS v3 config measured by DesignMD from https://emblematica.agency/esp on 2026-12-14.
/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    // measured breakpoints replace the defaults
    screens: {
      'sm': '480px',
      'md': '640px',
      'lg': '901px',
      'xl': '960px',
      '2xl': '1024px',
    },
    extend: {
      colors: {
        'bg-canvas': '#dadada', // Canvas
        'text-primary': '#323232', // Primary Text
        'text-secondary': '#0e0c0d', // Secondary Text
        'text-muted': '#08080a', // Muted Text
        'text-inverse': '#fbfbfb', // Inverse Text
        'accent': '#ff7db3', // Brand Accent
        'bg-surface': '#000000', // Surface
        'gray-mid': '#bdbdbd', // Gray Mid
        'gray-dark': '#4f4944', // Gray Dark
        'gray-light': '#f2f2f2', // Gray Light
        'red-mid': '#ff5490', // Red Mid
        'gray-deep': '#0e0c0d0f', // Gray Near-black
      },
      fontFamily: {
        display: ['Inter Tight', 'Arial', 'Helvetica', 'sans-serif'],
        body: ['Inter Tight', 'Arial', 'Helvetica', 'sans-serif'],
      },
      fontSize: {
        'display': ['93px', { lineHeight: '0.9', letterSpacing: '-0.37px', fontWeight: '800' }],
        'heading-xl': ['67px', { lineHeight: '1.05', fontWeight: '500' }],
        'heading-lg': ['65px', { lineHeight: '1.02', letterSpacing: '-1.93px', fontWeight: '500' }],
        'heading': ['54px', { lineHeight: '0.92', fontWeight: '700' }],
        'heading-sm': ['30px', { lineHeight: '1.12', fontWeight: '700' }],
        'subheading': ['16px', { lineHeight: '1.07', fontWeight: '800' }],
        'body': ['14px', { lineHeight: '1.03', fontWeight: '800' }],
      },
      borderRadius: {
        'sm': '12.8819px', // card
        'md': '16.5625px', // card
        'lg': '24px',
        'xl': '25.7639px',
        full: '9999px',
      },
      boxShadow: {
        'sm': 'rgba(14, 12, 13, 0.3) 0px 32px 80px 0px',
        'md': 'rgba(14, 12, 13, 0.12) 0px 29.4444px 73.6111px 0px, rgba(255, 255, 255, 0.45) 0px 0.920139px 0px 0px inset',
      },
      maxWidth: { container: '1320px' },
      transitionDuration: {
        'instant': '45ms',
        'fast': '180ms',
        'base': '260ms',
        'moderate': '540ms',
        'slow': '980ms',
      },
      transitionTimingFunction: {
        'custom-1': 'linear',
        'custom-2': 'ease',
        'custom-3': 'cubic-bezier(0.16, 1.00, 0.30, 1.00)',
        'custom-4': 'cubic-bezier(0.22, 1.00, 0.36, 1.00)',
      },
    },
  },
};
