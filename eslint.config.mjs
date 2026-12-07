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
      "array-bracket-newline": ["error", "always"],
      "brace-style": "error",
      "dot-location": ["error", "object"],
      indent: "error",
      "semi-style": ["error", "last"],
      "space-before-blocks": "error",
      "space-in-parens": ["error", "never"],
      "arrow-parens": ["error", "always"],
      "arrow-spacing": ["error", { before: true, after: true }],
      "prefer-arrow-callback": "error",
    },
  },
]);
