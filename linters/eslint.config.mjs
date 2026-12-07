import {
    defineConfig,
    globalIgnores,
} from "eslint/config";
import css from "@eslint/css";
import globals from "globals";
import html from "@html-eslint/eslint-plugin";
import json from "@eslint/json";
import markdown from "@eslint/markdown";
import path from "path";
import {rules as rulesCSS} from "./rules/eslint.rules.css.mjs";
import {rules as rulesHTML} from "./rules/eslint.rules.html.mjs";
import {rules as rulesJS} from "./rules/eslint.rules.js.mjs";
import {rules as rulesJSON} from "./rules/eslint.rules.json.mjs";
import {rules as rulesMD} from "./rules/eslint.rules.md.mjs";
import {rules as rulesSH} from "./rules/eslint.rules.sh.mjs";
import {rules as rulesTS} from "./rules/eslint.rules.ts.mjs";
import shell from "@eslint/shell";
import ts from "typescript-eslint";

const linterConfig = (files,
                      language,
                      languageOptions,
                      plugins,
                      rules) => ({
    files,
    ...(language && {language}),
    ...(languageOptions && {languageOptions}),
    name: `Linter: ${language || "js/ts"}`,
    ...(plugins && {plugins}),
    rules,
});

export default defineConfig([{
                                linterOptions: {
                                    reportUnusedDisableDirectives: "error",
                                    reportUnusedInlineConfigs: "error",
                                },
                                name: "Linter options",
                             },
                             globalIgnores(["build/**",
                                            "coverage/**",
                                            "dist/**",
                                            "package-*.json",
                                            "*.d.ts",
                                            "*.min.*"]),
                             linterConfig(["**/*.css"],
                                          "css/css",
                                          null,
                                          {css},
                                          rulesCSS),
                             linterConfig(["**/*.html"],
                                          "html/html",
                                          null,
                                          {html},
                                          rulesHTML),
                             linterConfig(["**/*.{js,jsx,mjs}"],
                                          null,
                                          {
                                              globals: {
                                                  ...globals.browser,
                                                  ...globals.nodeBuiltin,
                                              },
                                              parserOptions: {ecmaFeatures: {jsx: true}},
                                          },
                                          null,
                                          rulesJS),
                             linterConfig(["**/*.json"],
                                          "json/json",
                                          null,
                                          {json},
                                          rulesJSON),
                             linterConfig(["**/*.json5"],
                                          "json/json5",
                                          null,
                                          {json},
                                          rulesJSON),
                             linterConfig(["**/*.jsonc"],
                                          "json/jsonc",
                                          null,
                                          {json},
                                          rulesJSON),
                             linterConfig(["**/*.md"],
                                          "markdown/gfm",
                                          null,
                                          {markdown},
                                          rulesMD),
                             linterConfig(["**/*.bash"],
                                          "shell/bash",
                                          null,
                                          {shell},
                                          rulesSH),
                             linterConfig(["**/*.{ksh,mksh}"],
                                          "shell/mksh",
                                          null,
                                          {shell},
                                          rulesSH),
                             linterConfig(["**/*.sh"],
                                          "shell/posix",
                                          null,
                                          {shell},
                                          rulesSH),
                             linterConfig(["**/*.{mts,ts,tsx}"],
                                          null,
                                          {
                                              parser: ts.parser,
                                              parserOptions: {
                                                  ecmaFeatures: {jsx: true},
                                                  projectService: {
                                                      allowDefaultProject: ["*.config.{mts,ts,tsx}"],
                                                  },
                                                  sourceType: "module",
                                                  tsconfigRootDir: path.resolve(import.meta.dirname,
                                                                                ".."),
                                              },
                                          },
                                          {ts: ts.plugin},
                                          rulesTS)]);
