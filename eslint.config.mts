import { FlatCompat } from "@eslint/eslintrc";
import CheckFile from "eslint-plugin-check-file";
import PrettierPlugin from "eslint-plugin-prettier";

import { dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: {},
});

const eslintConfig = [
    ...compat.extends(
        "eslint:recommended",
        "plugin:react/recommended",
        "plugin:react-hooks/recommended",
        "plugin:@typescript-eslint/recommended",
    ),
    {
        plugins: {
            prettier: PrettierPlugin,
            "check-file": CheckFile,
        },
        settings: {
            react: {
                version: "detect",
            },
        },
        rules: {
            "no-multiple-empty-lines": ["warn", { max: 2, maxEOF: 1 }],
            "check-file/filename-naming-convention": [
                "error",
                {
                    "./src/hooks/**/*.{ts,tsx}": "CAMEL_CASE",
                    "./src/**/!(*hooks)/**/*.{jsx,tsx,js,ts,png,svg}": "KEBAB_CASE",
                    "**/*.{config}.*": "KEBAB_CASE",
                },
                {
                    ignoreMiddleExtensions: true,
                },
            ],
            "check-file/folder-naming-convention": [
                "error",
                {
                    "**/**/!(*api)/!(*proxy)/*": "KEBAB_CASE",
                },
            ],
            "react/react-in-jsx-scope": "off",
            "no-console": "warn",
            "react/prop-types": "off",
            "react/display-name": [0],
            "@typescript-eslint/no-unused-vars": ["warn"],
            "prettier/prettier": [
                "error",
                {
                    endOfLine: "auto",
                    singleQuote: false,
                    tabWidth: 4,
                },
            ],
        },
    },
];

export default eslintConfig;
