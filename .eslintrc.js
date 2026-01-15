const { defineConfig } = require('eslint/config');
const react = require('eslint-plugin-react');
const reactNative = require('eslint-plugin-react-native');

module.exports = defineConfig([
  {
    files: ['**/*.js', '**/*.jsx', '**/*.ts', '**/*.tsx'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parser: require('@babel/eslint-parser'),
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          presets: ['module:metro-react-native-babel-preset'],
        },
      },
    },
    plugins: {
      react,
      'react-native': reactNative,
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
    rules: {
      'no-unused-vars': 'warn',
      'semi': ['error', 'always'],
      'quotes': ['error', 'single']
    },
extends: [
  'eslint:recommended',
  'plugin:react/recommended',
  'prettier'
]
  },
  {
    ignores: ['dist', 'build'],
  },
]);
