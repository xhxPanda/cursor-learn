import vue from "eslint-plugin-vue";
import ts from "@vue/eslint-config-typescript";
import prettier from "@vue/eslint-config-prettier";

export default [
  {
    files: ["**/*.{ts,tsx,vue}"],
    ignores: ["dist", "cypress.config.ts"],
    languageOptions: {
      parserOptions: {
        project: "./tsconfig.json",
        extraFileExtensions: [".vue"]
      }
    },
    plugins: {
      vue
    },
    rules: {}
  },
  ts(),
  prettier()
];





