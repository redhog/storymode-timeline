import replace from '@rollup/plugin-replace';

// For non-ESM builds, replace import.meta.url with a runtime expression that
// resolves relative to the currently executing script tag.
const importMetaUrlShim =
  "(typeof document !== 'undefined' && document.currentScript && document.currentScript.src) || (typeof location !== 'undefined' && location.href) || ''";

const external = ['jquery', 'less'];

// UMD / AMD consumers are expected to supply jQuery as the global `jQuery`
// and less.js as `less`.
const globals = { jquery: 'jQuery', less: 'less' };

function nonEsmPlugins() {
  return [
    replace({
      'import.meta.url': importMetaUrlShim,
      preventAssignment: false,
    }),
  ];
}

export default [
  // ── ESM (original, unchanged) ──────────────────────────────────────────
  {
    input: 'Timeline.js',
    external,
    output: {
      file: 'dist/timeline-widget.esm.js',
      format: 'es',
      sourcemap: true,
    },
  },

  // ── UMD  (single <script> tag, no module loader needed) ───────────────
  {
    input: 'Timeline.js',
    external,
    plugins: nonEsmPlugins(),
    output: {
      file: 'dist/timeline-widget.umd.js',
      format: 'umd',
      name: 'TimelineWidget',
      globals,
      sourcemap: true,
    },
  },

  // ── AMD  (RequireJS / Dojo loader) ────────────────────────────────────
  {
    input: 'Timeline.js',
    external,
    plugins: nonEsmPlugins(),
    output: {
      file: 'dist/timeline-widget.amd.js',
      format: 'amd',
      amd: { id: 'timeline-widget' },
      globals,
      sourcemap: true,
    },
  },
];
