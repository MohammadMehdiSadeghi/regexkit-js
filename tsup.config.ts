import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    "patterns/index": "src/patterns/index.ts",
    "patterns/phone": "src/patterns/phone.ts",
    "patterns/iran": "src/patterns/iran.ts",
    "adapters/mongoose": "src/adapters/mongoose.ts",
    "builders/index": "src/builders/index.ts",
  },
  format: ["esm", "cjs"],
  dts: true,
  clean: true,
  sourcemap: false,
  treeshake: true,
  splitting: true,
  target: "es2020",
  outExtension({ format }) {
    return {
      js: format === "esm" ? ".mjs" : ".cjs",
    };
  },
});
