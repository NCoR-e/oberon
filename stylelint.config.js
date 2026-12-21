/** @type {import('stylelint').Config} */

export default {
  extends: ["stylelint-config-standard-scss", "stylelint-config-recess-order"],

  ignoreFiles: ["dist/**", "build/**", "node_modules/**", "coverage/**"],

  rules: {
    "color-hex-length": "short",
    "color-function-notation": "modern",
    "alpha-value-notation": "percentage",

    "length-zero-no-unit": true,
    "unit-disallowed-list": [
      ["px"],
      {
        ignoreProperties: {
          px: ["border", "border-top", "border-right", "border-bottom", "border-left", "outline", "box-shadow"],
        },

        ignoreMediaFeatureNames: {
          px: ["min-width", "max-width"],
        },
      },
    ],

    "selector-class-pattern": ["^[a-z][a-z0-9]*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$"],
    "custom-property-pattern": "^[a-z][a-z0-9]*(-[a-z0-9]+)*$",
    "keyframes-name-pattern": "^[a-z][a-z0-9-]*$",

    "max-nesting-depth": 3,
    "selector-max-compound-selectors": 4,
    "selector-max-id": 0,
    "declaration-no-important": [true, {severity: "warning"}],

    "no-descending-specificity": null,
    "selector-max-specificity": "0,3,0",

    "scss/dollar-variable-pattern": "^[a-z][a-z0-9-]*$",
    "scss/percent-placeholder-pattern": "^[a-z][a-z0-9-]*$",
    "scss/at-extend-no-missing-placeholder": true,
    "scss/at-use-no-unnamespaced": true,
    "scss/no-global-function-names": true,
    "scss/selector-no-redundant-nesting-selector": true,
    "scss/no-duplicate-dollar-variables": true,
    "scss/operator-no-unspaced": true,
    "scss/at-if-no-null": true,
    "scss/comment-no-loud": null,
    "custom-property-no-missing-var-function": true,
  },

  overrides: [
    {
      files: ["**/*.html", "**/*.vue", "**/*.svelte"],
      customSyntax: "postcss-html",
    },
  ],
};
