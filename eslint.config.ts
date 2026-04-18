import js from "@eslint/js"
import globals from "globals"
import tseslint from "typescript-eslint"
import { defineConfig } from "eslint/config"
import eslintConfigPrettier from "eslint-config-prettier/flat"

// eslint-disable-next-line no-restricted-exports
export default defineConfig({
  extends: [
    ...tseslint.configs.recommended,
    js.configs.recommended,
    eslintConfigPrettier
  ],
  files: ["**/*.{ts,tsx}"],
  languageOptions: {
    ecmaVersion: 2020,
    globals: {
      ...globals.browser,
      ...globals.node
    }
  },
  rules: {
    "no-useless-assignment": "error",
    "require-await": "error",
    "prefer-destructuring": "error",
    "prefer-arrow-callback": "error",
    "no-useless-return": "error",
    "no-unneeded-ternary": "error",
    "no-nested-ternary": "error",
    "no-empty-function": "error",
    "no-unused-vars": "off",
    "no-else-return": "error",
    "func-style": ["error", "expression"],
    "curly": ["error", "all"],
    "eqeqeq": "error",
    "camelcase": "off",
    "no-restricted-exports": [
      "error",
      { restrictDefaultExports: { direct: true } }
    ],
    "no-case-declarations": "off",
    "no-duplicate-imports": ["error", { allowSeparateTypeImports: false }],
    "@typescript-eslint/consistent-type-imports": [
      "error",
      {
        prefer: "type-imports",
        disallowTypeAnnotations: true,
        fixStyle: "inline-type-imports"
      }
    ]
  }
})
