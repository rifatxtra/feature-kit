import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import babel from "@rollup/plugin-babel";
import peerDepsExternal from "rollup-plugin-peer-deps-external";

// Suppress "use client" directive warning — we handle it via output banner
const onwarn = (warning, warn) => {
    if (warning.code === "MODULE_LEVEL_DIRECTIVE") return;
    warn(warning);
};

const sharedPlugins = [
    peerDepsExternal(),
    resolve({ extensions: [".js", ".jsx"] }),
    commonjs(),
    babel({
        babelHelpers: "bundled",
        extensions: [".js", ".jsx"],
        presets: [
            ["@babel/preset-env", { targets: "defaults", modules: false }],
            ["@babel/preset-react", { runtime: "automatic" }],
        ],
        exclude: "node_modules/**",
    }),
];

const createOutput = (name, useClient = false) => {
    const banner = useClient ? '"use client";\n' : "";
    return [
        {
            file: `dist/${name}.esm.js`,
            format: "esm",
            sourcemap: true,
            banner,
        },
        {
            file: `dist/${name}.cjs.js`,
            format: "cjs",
            sourcemap: true,
            exports: "named",
            banner,
        },
    ];
};

export default [
    // Main barrel — everything
    {
        input: "src/index.js",
        output: createOutput("index"),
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
            "web-vitals",
        ],
    },
    // Utils only
    {
        input: "src/utils/index.js",
        output: createOutput("utils"),
        plugins: sharedPlugins,
        onwarn,
        external: ["web-vitals"],
    },
    // Components only — "use client" banner injected into output
    {
        input: "src/components/index.js",
        output: createOutput("components", true),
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
        ],
    },
    // Contexts only — "use client" banner injected into output
    {
        input: "src/contexts/index.js",
        output: createOutput("contexts", true),
        plugins: sharedPlugins,
        onwarn,
    },
];
