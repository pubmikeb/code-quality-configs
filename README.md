# Code Quality Configs

A set of ESLint, EditorConfig, and Prettier configurations for various programming languages and formats.

## Features

This project provides pre-configured ESLint rules for the following file types:

- Bash / MirBSD / POSIX Shell
- CSS
- HTML
- JavaScript / TypeScript
- JSON / JSON5 / JSONC
- Markdown

## Requirements

- Node.js >= 26.14.0
- npm >= 12.2.3

## Installation

```shell
npm install
```

## Usage

### Format files

Run Prettier on project files in preview mode:

```shell
npm run format:check
```

### Fix formatting issues

Automatically fix fixable formatting issues:

```shell
npm run format:fix
```

### Lint files

Run ESLint on project files in preview mode:

```shell
npm run lint:check
```

### Lint files with caching

For faster later runs, use caching:

```shell
npm run lint:check:cache
```

### Fix linting issues

Automatically fix fixable linting issues:

```shell
npm run lint:fix
```

### Type checking

Run TypeScript type checking without emitting files:

```shell
npm run typecheck
```

## Project Structure

```shell
code-quality-configs/
│── rules/
│   ├── eslint.rules.css.mjs   # CSS rules
│   ├── eslint.rules.html.mjs  # HTML rules
│   ├── eslint.rules.js.mjs    # JavaScript rules
│   ├── eslint.rules.json.mjs  # JSON / JSON5 / JSONC rules
│   ├── eslint.rules.md.mjs    # Markdown rules
│   ├── eslint.rules.sh.mjs    # Shell rules
│   └── eslint.rules.ts.mjs    # TypeScript rules
├── .editorconfig               # EditorConfig configuration
├── .prettierignore             # Prettier ignore files
├── eslint.config.mjs           # ESLint configuration
├── LICENSE                     # License
├── package.json                # Package manifest
├── prettier.config.mjs         # Prettier configuration
└── README.md                   # Project description and documentation
```

## Dependencies

| Package                                                                     | Description                   |
|-----------------------------------------------------------------------------|-------------------------------|
| [@eslint/css](https://github.com/eslint/css)                                | CSS linting                   |
| [@eslint/json](https://github.com/eslint/json)                              | JSON linting                  |
| [@eslint/markdown](https://github.com/eslint/markdown)                      | Markdown linting              |
| [@eslint/shell](https://github.com/eslint/shell)                            | Shell linting                 |
| [@html-eslint/eslint-plugin](https://github.com/yeonjuan/html-eslint)       | HTML linting                  |
| [eslint](https://github.com/eslint/eslint)                                  | Code linting engine           |
| [globals](https://github.com/sindresorhus/globals)                          | JavaScript global identifiers |
| [prettier](https://github.com/prettier/prettier)                            | Code formatting engine        |
| [typescript-eslint](https://github.com/typescript-eslint/typescript-eslint) | TypeScript support for ESLint |

## Usage in Other Projects

To use these configurations in another project:

1. Make sure required dependencies are installed.
2. Copy the `rules` folder, `.editorconfig`, `.prettierignore`, `eslint.config.mjs`, and `prettier.config.mjs` to the root directory of the target project.
3. Copy required npm-scripts to the target project's `package.json`.

## License

MIT

## Author

[Mike B.](https://github.com/pubmikeb)

## Contributing

[Issues](https://github.com/pubmikeb/code-quality-configs/issues), [pull requests](https://github.com/pubmikeb/code-quality-configs/pulls), and [general feedback](https://github.com/pubmikeb/code-quality-configs/discussions) are welcome.
