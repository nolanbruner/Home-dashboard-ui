// @ts-check
const eslint = require('@eslint/js');
const { defineConfig } = require('eslint/config');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');

const layerImportRestriction = (patterns, message) => ({
  'no-restricted-imports': [
    'error',
    {
      patterns: patterns.map((pattern) => ({
        group: [pattern],
        message,
      })),
    },
  ],
});

module.exports = defineConfig([
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.stylistic,
      angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        { type: 'attribute', prefix: 'test', style: 'camelCase' },
      ],
      '@angular-eslint/component-selector': [
        'error',
        { type: 'element', prefix: 'test', style: 'kebab-case' },
      ],
    },
  },
  {
    files: ['src/app/shared/**/*.ts'],
    rules: layerImportRestriction(
      [
        '@core/*',
        '@domains/*',
        '@features/*',
        '**/app/core/*',
        '**/app/domains/*',
        '**/app/features/*',
        '**/app/layout/*',
      ],
      'shared MUST NOT import core, domains, features, or layout',
    ),
  },
  {
    files: ['src/app/core/**/*.ts'],
    rules: layerImportRestriction(
      [
        '@domains/*',
        '@features/*',
        '**/app/domains/*',
        '**/app/features/*',
        '**/app/layout/*',
      ],
      'core MUST NOT import domains, features, or layout',
    ),
  },
  {
    files: ['src/app/domains/**/*.ts'],
    rules: layerImportRestriction(
      ['@features/*', '**/app/features/*', '**/app/layout/*'],
      'domains MUST NOT import features or layout',
    ),
  },
  {
    files: ['**/*.html'],
    extends: [angular.configs.templateRecommended, angular.configs.templateAccessibility],
    rules: {},
  },
]);
