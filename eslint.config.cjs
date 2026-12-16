const js = require('@eslint/js');
const nextPlugin = require('@next/eslint-plugin-next');
const prettierPlugin = require('eslint-plugin-prettier');
const typescript = require('typescript-eslint');

// Next.js core-web-vitals flat config
const nextCoreWebVitals = nextPlugin.configs['core-web-vitals'];

module.exports = [
  nextCoreWebVitals,
  // 0. Global ignores for generated files
  {
    ignores: ['**/.next/**', '**/node_modules/**', '**/dist/**', '**/.pnpm-store/**', '**/pnpm-lock.yaml', '**/ormconfig.ts'],
  },

  // 1. Configuration files (no type checking, simple parser) - MUST COME FIRST
  {
    files: [
      '**/*.config.js',
      '**/*.config.*.js',
      '**/next.config.js',
      '**/tailwind.config.js',
      '**/postcss.config.js',
      '**/jest.config.js',
      '**/jest.setup.js',
    ],
    ignores: ['**/.next/**', '**/node_modules/**'],
    plugins: {
      'prettier': prettierPlugin,
    },
    languageOptions: {
      globals: {
        module: 'readonly',
        exports: 'writable',
        require: 'readonly',
      },
      parser: js.parser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    rules: {
      'prettier/prettier': 'off',
    },
  },

  // 2. Test files configuration
  {
    files: ['**/__tests__/**/*.{js,jsx,ts,tsx}'],
    ignores: ['**/.next/**', '**/node_modules/**', '**/*.config.*', '**/jest.setup.js', '**/next.config.js', '**/tailwind.config.js', '**/postcss.config.js', '**/jest.config.js'],
    plugins: {
      '@typescript-eslint': typescript.plugin,
      'prettier': prettierPlugin,
      'next': nextPlugin,
    },
    languageOptions: {
      globals: {
        React: 'readonly',
        console: 'readonly',
        process: 'readonly',
        fetch: 'readonly',
        describe: 'readonly',
        it: 'readonly',
        test: 'readonly',
        expect: 'readonly',
        jest: 'readonly',
        beforeEach: 'readonly',
        afterEach: 'readonly',
        beforeAll: 'readonly',
        afterAll: 'readonly',
        global: 'readonly',
      },
      parser: typescript.parser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
        project: true,
      },
    },
    rules: {
      'next/no-html-link-for-pages': 'error',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/ban-ts-comment': 'error',
      '@typescript-eslint/prefer-optional-chain': 'error',
      '@typescript-eslint/prefer-nullish-coalescing': 'error',
      'no-undef': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },

  // 3. Script files configuration (no type checking required)
  {
    files: ['**/scripts/**/*.{js,ts}'],
    ignores: ['**/.next/**', '**/node_modules/**', '**/*.config.*', '**/jest.setup.js', '**/next.config.js', '**/tailwind.config.js', '**/postcss.config.js', '**/jest.config.js'],
    plugins: {
      '@typescript-eslint': typescript.plugin,
      'prettier': prettierPlugin,
    },
    languageOptions: {
      globals: {
        console: 'writable',
        process: 'readonly',
        fetch: 'readonly',
        setTimeout: 'readonly',
        clearTimeout: 'readonly',
        setInterval: 'readonly',
        clearInterval: 'readonly',
      },
      parser: typescript.parser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        project: false,
      },
    },
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/ban-ts-comment': 'error',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },

  // 4. TypeScript files configuration (main source files only)
  {
    files: ['**/*.{ts,tsx}'],
    ignores: ['**/.next/**', '**/node_modules/**', '**/dist/**', '**/__tests__/**', '**/*.config.*', '**/jest.setup.js', '**/next.config.js', '**/tailwind.config.js', '**/postcss.config.js', '**/jest.config.js', '**/ormconfig.ts'],
    plugins: {
      '@typescript-eslint': typescript.plugin,
      'prettier': prettierPlugin,
      'next': nextPlugin,
    },
    languageOptions: {
      globals: {
        React: 'readonly',
        console: 'writable',
        process: 'readonly',
        fetch: 'readonly',
      },
      parser: typescript.parser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
        project: true,
      },
    },
    rules: {
      'next/no-html-link-for-pages': 'error',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/ban-ts-comment': 'error',
      '@typescript-eslint/prefer-optional-chain': 'error',
      '@typescript-eslint/prefer-nullish-coalescing': 'error',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },

  // 5. JavaScript/JSX files configuration (app files - TypeScript syntax)
  {
    files: ['**/app/**/*.{js,jsx}'],
    ignores: ['**/.next/**', '**/node_modules/**', '**/*.config.*', '**/jest.setup.js', '**/next.config.js', '**/tailwind.config.js', '**/postcss.config.js', '**/jest.config.js'],
    plugins: {
      '@typescript-eslint': typescript.plugin,
      'prettier': prettierPlugin,
      'next': nextPlugin,
    },
    languageOptions: {
      globals: {
        React: 'readonly',
        console: 'writable',
        fetch: 'readonly',
      },
      parser: typescript.parser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
        project: false,
      },
    },
    rules: {
      'next/no-html-link-for-pages': 'error',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/ban-ts-comment': 'error',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },

  // 6. JavaScript files configuration (non-app files - Node.js environment)
  {
    files: ['**/*.{js,jsx}'],
    ignores: ['**/.next/**', '**/node_modules/**', '**/app/**', '**/__tests__/**', '**/scripts/**', '**/*.config.*', '**/jest.setup.js', '**/next.config.js', '**/tailwind.config.js', '**/postcss.config.js', '**/jest.config.js', '**/ormconfig.ts'],
    plugins: {
      '@typescript-eslint': typescript.plugin,
      'prettier': prettierPlugin,
      'next': nextPlugin,
    },
    languageOptions: {
      globals: {
        React: 'readonly',
        console: 'writable',
        process: 'readonly',
        fetch: 'readonly',
        setTimeout: 'readonly',
        clearTimeout: 'readonly',
        setInterval: 'readonly',
        clearInterval: 'readonly',
        localStorage: 'readonly',
        document: 'readonly',
        window: 'readonly',
      },
      parser: typescript.parser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
        project: false,
      },
    },
    rules: {
      'next/no-html-link-for-pages': 'error',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/ban-ts-comment': 'error',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },

  // 7. Base JavaScript config for other JS files
  {
    files: ['**/*.js'],
    ignores: [
      '**/.next/**',
      '**/node_modules/**',
      '**/app/**',
      '**/__tests__/**',
      '**/scripts/**',
      '**/*.config.*',
    ],
    plugins: {
      'prettier': prettierPlugin,
    },
    languageOptions: {
      globals: {
        console: 'writable',
        process: 'readonly',
        fetch: 'readonly',
        setTimeout: 'readonly',
        clearTimeout: 'readonly',
        setInterval: 'readonly',
        clearInterval: 'readonly',
      },
      parser: js.parser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    rules: {
      'prettier/prettier': 'error',
    },
  },
];
