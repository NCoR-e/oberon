import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier/flat";
import {defineConfig, globalIgnores} from "eslint/config";

export default defineConfig([
  globalIgnores(["dist/**", "build/**", "coverage/**", ".vite/**", "node_modules/**"]),

  js.configs.recommended,

  {
    name: "app/browser",
    files: ["src/**/*.{js,mjs}"],

    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {...globals.browser},
    },

    linterOptions: {
      reportUnusedDisableDirectives: "warn",
    },

    rules: {
      "no-unused-vars": ["warn", {argsIgnorePattern: "^_", varsIgnorePattern: "^_"}],
      "no-undef": "error",
      "no-debugger": "warn",
      "no-console": [
        "warn",
        {
          allow: ["warn", "error", "info"],
        },
      ],
      "no-alert": "warn",
      "no-implied-eval": "error",
      "no-new-func": "error",
      "no-script-url": "error",
      "require-atomic-updates": "off",
      "no-unused-private-class-members": "error",
      eqeqeq: ["error", "smart"],
      curly: ["error", "multi-line"],
      "prefer-const": "error",
      "no-var": "error",
      "object-shorthand": "error",
      "prefer-template": "error",
      "prefer-arrow-callback": "error",
      "prefer-destructuring": "error",
      "no-else-return": "warn",
      "no-lonely-if": "warn",
      "no-unneeded-ternary": "warn",
      "no-useless-return": "warn",
      "no-useless-concat": "warn",
      "no-useless-rename": "warn",
      "no-implicit-coercion": "warn",
      "no-param-reassign": ["warn", {props: false}],
      "no-shadow": "warn",
      "no-return-assign": "error",
      "no-sequences": "error",
      "no-array-constructor": "error",
      "no-object-constructor": "error",
      "no-new-wrappers": "error",
      "no-throw-literal": "error",
      "no-warning-comments": ["warn", {terms: ["todo", "fixme"], location: "anywhere"}],
      "no-duplicate-imports": "error",
      "no-restricted-imports": ["error", {patterns: [{group: ["../*"], message: "Выход из папки — только через алиасы."}]}],

      "no-restricted-syntax": [
        "error",
        {selector: "WithStatement", message: "with запрещён."},
        {selector: "TSAsExpression", message: "Это JS-файл."},
        {selector: "CallExpression[callee.name='eval']", message: "eval запрещён."},
      ],
    },
  },

  {
    name: "app/node-tooling",
    files: ["**/*.config.{js,mjs,cjs,ts}", "vite.config.*", "scripts/**/*.{js,mjs,cjs}"],
    languageOptions: {
      sourceType: "module",
      globals: {...globals.node},
    },

    rules: {
      "no-console": "off",
    },
  },

  {
    name: "app/tests",
    files: ["**/*.{test,spec}.{js,mjs}", "tests/**/*.{js,mjs}"],
    languageOptions: {globals: {...globals.node}},
    rules: {
      "no-unused-expressions": "off",
      "max-lines-per-function": "off",
    },
  },

  prettier,
]);
