import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import babel from "@rollup/plugin-babel";
import peerDepsExternal from "rollup-plugin-peer-deps-external";
import dts from "rollup-plugin-dts";

// Suppress "use client" directive warning — we handle it via output banner
const onwarn = (warning, warn) => {
    if (warning.code === "MODULE_LEVEL_DIRECTIVE") return;
    warn(warning);
};

const sharedPlugins = [
    peerDepsExternal(),
    resolve({ extensions: [".js", ".jsx", ".ts", ".tsx"] }),
    commonjs(),
    babel({
        babelHelpers: "bundled",
        extensions: [".js", ".jsx", ".ts", ".tsx"],
        presets: [
            ["@babel/preset-env", { targets: "defaults", modules: false }],
            ["@babel/preset-react", { runtime: "automatic" }],
            "@babel/preset-typescript",
        ],
        exclude: "node_modules/**",
    }),
];

const createOutput = (format) => {
    return {
        dir: "dist",
        format,
        sourcemap: true,
        entryFileNames: `[name].${format === "esm" ? "esm" : "cjs"}.js`,
        chunkFileNames: `chunks/[name]-[hash].${format === "esm" ? "esm" : "cjs"}.js`,
        exports: "named",
        banner: (chunk) => {
            // Components, Contexts, and Layouts (and the barrel that re-exports them) need the "use client" directive
            if (["components", "contexts", "layouts", "index"].includes(chunk.name)) {
                return '"use client";\n';
            }
            return "";
        },
    };
};

export default [
    // Consolidated JS Build — enables shared chunks for Contexts/Hooks
    {
        input: {
            index: "src/index.ts",
            utils: "src/utils/index.ts",
            components: "src/components/index.ts",
            contexts: "src/contexts/index.ts",
            layouts: "src/layouts/index.ts",
        },
        output: [createOutput("esm"), createOutput("cjs")],
        plugins: sharedPlugins,
        onwarn,
        external: [
            "apexcharts",
            "@tiptap/react",
            "@tiptap/starter-kit",
            "@tiptap/extension-text-align",
            "@tiptap/extension-bullet-list",
            "@tiptap/extension-ordered-list",
            "@tiptap/extension-heading",
            "@tiptap/extension-paragraph",
            "@tiptap/extension-link",
            "@tiptap/extension-table",
            "@tiptap/extension-table-row",
            "@tiptap/extension-table-cell",
            "@tiptap/extension-table-header",
            "@tiptap/extension-color",
            "@tiptap/extension-text-style",
            "@tiptap/extension-image",
            "web-vitals",
            "react",
            "react-dom",
            "react/jsx-runtime",
            "lucide-react",
        ],
    },
    // Types bundling remains separate (no runtime context issues)
    {
        input: "src/index.ts",
        output: [{ file: "dist/index.d.ts", format: "esm" }],
        plugins: [dts()],
    },
    {
        input: "src/utils/index.ts",
        output: [{ file: "dist/utils.d.ts", format: "esm" }],
        plugins: [dts()],
    },
    {
        input: "src/components/index.ts",
        output: [{ file: "dist/components.d.ts", format: "esm" }],
        plugins: [dts()],
    },
    {
        input: "src/contexts/index.ts",
        output: [{ file: "dist/contexts.d.ts", format: "esm" }],
        plugins: [dts()],
    },
    {
        input: "src/layouts/index.ts",
        output: [{ file: "dist/layouts.d.ts", format: "esm" }],
        plugins: [dts()],
    },
];
