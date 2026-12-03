import { defineConfig, globalIgnores } from 'eslint/config'
import js from '@eslint/js'
import globals from 'globals'

export default defineConfig([
    globalIgnores(['dist']),

    {
        files: ['**/*.{js,jsx}'],
        plugins: { js },
        extends: ['js/recommended'],

        languageOptions: {
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
            },

            globals: {
                ...globals.browser,
                ...globals.es2021,
            },
        },
    },

    {
        rules: {
            'no-unused-vars': 'warn',
            'no-undef': 'warn',
        },
    },
])
