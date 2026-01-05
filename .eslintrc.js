module.exports = {
  root: true,
  extends: [
    "expo",
    "plugin:@typescript-eslint/recommended",
  ],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: "module",
    project: "./tsconfig.json",
  },
  plugins: ["@typescript-eslint"],
  rules: {
    "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    "@typescript-eslint/explicit-module-boundary-types": "off",
    "@typescript-eslint/no-explicit-any": "warn",
    "quotes": ["error", "double"],
    "indent": ["error", 2],
  },
  overrides: [
    {
      files: ["functions/**/*.ts"],
      env: {
        node: true,
        es6: true,
      },
      extends: [
        "eslint:recommended",
        "plugin:@typescript-eslint/recommended",
        "google",
      ],
      rules: {
        "quotes": ["error", "double"],
        "import/no-unresolved": "off",
        "indent": ["error", 2],
        "require-jsdoc": "off",
        "valid-jsdoc": "off",
      },
    },
  ],
};


