import oxlint from "eslint-plugin-oxlint";
import perfectionist from "eslint-plugin-perfectionist";
import regexp from "eslint-plugin-regexp";
import sonarjs from "eslint-plugin-sonarjs";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
  globalIgnores(["node_modules", "dist"]),
  {
    files: ["**/*.ts"],
    extends: [
      tseslint.configs.base,

      // General linter rules
      sonarjs.configs.recommended,
      regexp.configs.recommended,

      oxlint.configs["flat/recommended"],
    ],
    plugins: {
      perfectionist,
    },
    rules: {
      "perfectionist/sort-array-includes": "error",
      "perfectionist/sort-classes": "error",
      "perfectionist/sort-decorators": "error",
      "perfectionist/sort-enums": "error",
      "perfectionist/sort-export-attributes": "error",
      "perfectionist/sort-exports": "error",
      "perfectionist/sort-heritage-clauses": "error",
      "perfectionist/sort-import-attributes": "error",
      "perfectionist/sort-interfaces": "error",
      "perfectionist/sort-intersection-types": "error",
      "perfectionist/sort-maps": "error",
      "perfectionist/sort-modules": "error",
      "perfectionist/sort-named-exports": "error",
      "perfectionist/sort-named-imports": ["error", { groups: ["type-import", "value-import"] }],
      "perfectionist/sort-object-types": "error",
      "perfectionist/sort-objects": "error",
      "perfectionist/sort-sets": "error",
      "perfectionist/sort-switch-case": "error",
      "perfectionist/sort-union-types": "error",
      "perfectionist/sort-variable-declarations": "error",

      // Regexp rules turned off as Oxlint can handle them
      "no-regex-spaces": "off",
      "prefer-regex-literals": "off",
      "regexp/no-invalid-regexp": "off",
      "regexp/no-misleading-unicode-character": "off",
      "regexp/no-useless-backreference": "off",
      "regexp/no-useless-escape": "off",
    },
    settings: {
      perfectionist: { type: "natural", order: "asc" },
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.node,
      parserOptions: {
        parser: tseslint.parser,
        project: ["./tsconfig.json"],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
