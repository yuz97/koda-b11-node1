import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.node },
  },
  { files: ["**/*.js"], languageOptions: { sourceType: "commonjs" } },
  {
    rules: {
      "array-bracket-spacing": ["error", "never"],
      "dot-location": ["error", "object"],
      "space-before-blocks": "error",
      "arrow-parens": ["error", "always"],
      "arrow-spacing": ["error", { before: true, after: true }],
      "prefer-arrow-callback": "error",
      "comma-spacing": "error",
      "brace-style": "error",
    },
  },
]);
