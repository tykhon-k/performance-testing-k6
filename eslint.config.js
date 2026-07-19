import js from "@eslint/js";

export default [
  { ignores: ["node_modules/**", "results/**"] },
  js.configs.recommended,
  {
    languageOptions: { ecmaVersion: "latest", sourceType: "module" },
    // k6 injects globals (__ENV, __VU, __ITER) and resolves k6/* imports at
    // runtime; the checker for undefined names is off for this reason.
    rules: { "no-undef": "off" },
  },
];
