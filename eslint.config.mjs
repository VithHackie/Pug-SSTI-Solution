import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";
import customTest from "./eslint-custom-plugins/SSTI_vulnerable/index.js";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js,
      "custom-test" : customTest
     },
    extends: ["js/recommended"],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  },
  { files: ["**/*.js"], languageOptions: { sourceType: "commonjs" } },
  {
    "rules" : {
      'no-unused-vars' : "warn",
      'custom-test/no-use-of-replace':"error",
      'custom-test/no-use-of-catenation':"error"
    }
  }
]);
