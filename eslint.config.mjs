import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  {
    rules: {
      // Set explicitly so it stays an error even if Next's preset relaxes it.
      "@typescript-eslint/no-explicit-any": "error",
      // Stands in for tsc's noUnusedLocals, which Next's generated files trip.
      "@typescript-eslint/no-unused-vars": "error",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
