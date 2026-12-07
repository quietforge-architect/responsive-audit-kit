/**
 * stylelint-tokens.config.cjs — ban magic numbers outside token files.
 *
 * Enforces the KB §2 rule: every padding/margin/gap/font-size/radius/z-index
 * resolves to a token. Token definition files are whitelisted below.
 *
 * Usage:
 *   npm i -D stylelint
 *   npx stylelint "**/*.css" --config gates/stylelint-tokens.config.cjs
 */
module.exports = {
  rules: {
    "declaration-property-value-allowed-list": [
      {
        "/^(padding|padding-block|padding-inline|padding-top|padding-right|padding-bottom|padding-left)$/",
        ["/^var\\(--/"], // must be a custom property
      },
      {
        "/^(margin|margin-block|margin-inline|margin-top|margin-right|margin-bottom|margin-left)$/",
        ["/^var\\(--/", "/^auto$/", 0], // tokens, auto, or 0
      },
      { "gap": ["/^var\\(--/"] },
      { "font-size": ["/^var\\(--/"] },
      { "border-radius": ["/^var\\(--/", "/^9999?px$/", "/^50%$/"] },
      { "z-index": ["/^var\\(--/", "/^-?1$/"] }, // named scale, or the -1 stacking trick
      { "/^color$|background$|background-color$|border.*color$|outline-color$/": ["/^var\\(--/", "transparent", "currentColor"] },
    ],
    "declaration-no-important": true,
  },
  // Files where raw values are ALLOWED: the token definition layer itself.
  ignoreFiles: ["**/tokens*.css", "**/themes/**/*.css"],
  defaultSeverity: "error",
};
