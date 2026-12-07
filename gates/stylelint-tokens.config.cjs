/**
 * stylelint-tokens.config.cjs — ban magic numbers outside token files.
 *
 * Enforces the KB §2 rule: every padding/margin/gap/font-size/radius/z-index
 * resolves to a token. Token definition files are whitelisted below.
 *
 * Semantics (per stylelint docs, verified 2026-12-07):
 *   - value REGEXES match the ENTIRE declaration value → multi-token shorthands
 *     (e.g. "var(--s) var(--l)") need a whole-value pattern, not a prefix match;
 *   - plain STRINGS in the allowed lists are exact matches ("0", "auto").
 * 0 is not a magic number (KB §9); z-index: 0 / -1 are legitimate stacking
 * idioms, not scale violations.
 *
 * Usage:
 *   npm i -D stylelint
 *   npx stylelint ./src --config gates/stylelint-tokens.config.cjs
 */
module.exports = {
  defaultSeverity: "error",
  // Files where raw values are ALLOWED: the token definition layer itself.
  ignoreFiles: ["**/tokens*.css", "**/themes/**/*.css", "**/starter/**"],
  rules: {
    "declaration-property-value-allowed-list": {
      // spacing: token shorthand, 0-composed, calc(var()), auto
      "/^(padding|padding-block|padding-inline|padding-top|padding-right|padding-bottom|padding-left)$/": [
        "/^var\\(--[\\w-]+\\)( var\\(--[\\w-]+\\))*$/",
        "/^0( var\\(--[\\w-]+\\))*$/",
        "/^calc\\(\\s*var\\(--/",
        "auto",
      ],
      "/^(margin|margin-block|margin-inline|margin-top|margin-right|margin-bottom|margin-left)$/": [
        "/^var\\(--[\\w-]+\\)( var\\(--[\\w-]+\\))*$/",
        "/^0( var\\(--[\\w-]+\\))*$/",
        "/^0 auto$/",
        "/^calc\\(\\s*var\\(--/",
        "auto",
      ],
      "gap": [
        "/^var\\(--[\\w-]+\\)( var\\(--[\\w-]+\\))*$/",
        "/^0( var\\(--[\\w-]+\\))*$/",
        "/^calc\\(\\s*var\\(--/",
      ],
      "font-size": [
        "/^var\\(--[\\w-]+\\)$/",
        "/^calc\\(\\s*var\\(--/",
      ],
      "border-radius": [
        "/^var\\(--[\\w-]+\\)$/",
        "50%",
        "9999px",
        "0",
      ],
      "z-index": [
        "/^var\\(--[\\w-]+\\)$/",
        "0",
        "-1",
        "auto",
      ],
      // colors: semantic tokens only (transparent/currentColor are keywords, not magic)
      "/^(color|background|background-color|border.*color|outline-color)$/": [
        "/^var\\(--[\\w-]+\\)$/",
        "transparent",
        "currentColor",
      ],
    },
    "declaration-no-important": true,
  },
};
