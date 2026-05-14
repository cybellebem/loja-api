import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import eslintPluginPrettier from "eslint-plugin-prettier";
import { defineConfig } from "eslint/config";
import globals from "globals";
export default defineConfig([
  // Regras recomendadas do ESLint
  js.configs.recommended,
  // Regras personalizadas + integração com Prettier
  {
    files: ["**/*.{js,cjs}"],
    languageOptions: {
      sourceType: "commonjs",
      globals: globals.node,
      ecmaVersion: "latest",
    },
    plugins: {
      prettier: eslintPluginPrettier,
    },
    rules: {
      "prefer-const": "error", // Use const se possível
      "no-console": "warn", // Evita uso indiscriminado de console.log
      "consistent-return": "warn", // Retornos coerentes em funções
      "prefer-template": "warn", // Usa template strings ao invés de concatenação
      "prettier/prettier": "error", // Mostra erros de formatação do Prettier como erros do ESLint
    },
  },
  // Desativa regras do ESLint que conflitam com o Prettier
  prettier,
]);
