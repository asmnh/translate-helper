import js from "@eslint/js";
import vue from "eslint-plugin-vue";
import globals from "globals";
import tseslint from "typescript-eslint";

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...vue.configs["flat/essential"],
  {
    files: ["**/*.vue"],
    languageOptions: { parserOptions: { parser: tseslint.parser } },
  },
  { languageOptions: { globals: globals.browser } },
  { files: ["src/views/*.vue"], rules: { "vue/multi-word-component-names": "off" } },
  {
    files: ["tests/**/*.ts"],
    languageOptions: { globals: globals.mocha },
    rules: { "@typescript-eslint/no-unused-expressions": "off" },
  },
];
