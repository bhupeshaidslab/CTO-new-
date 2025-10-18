module.exports = {
  root: true,
  extends: ['next/core-web-vitals', 'plugin:tailwindcss/recommended', 'prettier'],
  env: {
    browser: true,
    es2021: true
  },
  plugins: ['tailwindcss'],
  settings: {
    tailwindcss: {
      callees: ['cn'],
      config: 'tailwind.config.ts'
    }
  },
  rules: {
    'tailwindcss/classnames-order': 'warn',
    'tailwindcss/no-custom-classname': 'off'
  },
  overrides: [
    {
      files: ['**/*.test.{ts,tsx}', '**/__tests__/**/*.{ts,tsx}'],
      env: {
        jest: true
      }
    }
  ]
};
