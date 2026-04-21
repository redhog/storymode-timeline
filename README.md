# storymode-timeline

Interactive timeline / time-range slider widget. Supports panning, zooming,
touch pinch-to-zoom, drag-handles for resizing the selected window, tickmark
labels that adapt to the visible range, and arbitrary coloured range marks.

**Repository:** https://github.com/redhog/storymode-timeline  
**npm:** https://www.npmjs.com/package/storymode-timeline

---

## Prerequisites

The widget requires **jQuery** and the **less.js** runtime to be available at
run-time. They are declared as `peerDependencies` and must be provided by the
host application; they are never bundled into the widget itself.

---

## Installation

```bash
npm install storymode-timeline
```

---

## Usage

### ES module (bundler or native `<script type="module">`)

```js
import Timeline from 'storymode-timeline';
// or, pointing directly at the ESM build:
// import Timeline from 'storymode-timeline/dist/timeline-widget.esm.js';

const tl = new Timeline({
  windowStart: new Date('2024-01-01'),
  windowEnd:   new Date('2024-06-01'),
});
tl.placeAt(document.getElementById('timeline-container'));
tl.startup();
```

### UMD — plain `<script>` tag (no module loader)

Include jQuery and less.js **before** the widget, then load the UMD bundle.
The widget is exposed as the global `TimelineWidget`.

```html
<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/less@4/dist/less.min.js"></script>

<script src="https://redhog.github.io/storymode-timeline/dist/timeline-widget.umd.js"></script>

<div id="timeline-container"></div>
<script>
  var tl = new TimelineWidget({
    windowStart: new Date('2024-01-01'),
    windowEnd:   new Date('2024-06-01'),
  });
  tl.placeAt(document.getElementById('timeline-container'));
  tl.startup();
</script>
```

### AMD — RequireJS / Dojo loader

The AMD bundle is pre-registered with the module id `timeline-widget`.

```js
require(['timeline-widget'], function (Timeline) {
  var tl = new Timeline({
    windowStart: new Date('2024-01-01'),
    windowEnd:   new Date('2024-06-01'),
  });
  tl.placeAt(document.getElementById('timeline-container'));
  tl.startup();
});
```

Configure your loader to map the module id and its externals:

```js
require.config({
  paths: {
    'timeline-widget': 'node_modules/storymode-timeline/dist/timeline-widget.amd',
    'jquery':          'https://code.jquery.com/jquery-3.7.1.min',
    'less':            'https://cdn.jsdelivr.net/npm/less@4/dist/less.min',
  },
});
```

---

## API

### Constructor options (all optional)

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `windowStart` | `Date` | `1970-01-01` | Left edge of the selected window |
| `windowEnd` | `Date` | `1970-01-02` | Right edge of the selected window |
| `minWindowSize` | `number` (ms) | 1 hour | Minimum selectable range |
| `maxWindowSize` | `number` (ms) | 2 years | Maximum selectable range |
| `zoomSize` | `number` | `1.2` | Zoom factor per step |
| `snapZoomToTickmarks` | `bool` | `false` | Snap zoom level to nearest tickmark interval |
| `context` | `number` (%) | `25` | Visible context on each side of the window |
| `rangemarks` | `Array` | white bg | Coloured bands drawn on the timeline |
| `startLabelPosition` | `string` | `'inside'` | `'inside'`, `'top-left'`, or `'top-right'` |
| `lengthLabelPosition` | `string` | `'inside'` | Same options as above |
| `endLabelPosition` | `string` | `'inside'` | Same options as above |
| `dragHandles` | `bool` | `true` | Show drag handles on the window edges |
| `zoomPosition` | `string` | `'left'` | Position of the zoom buttons |
| `paths.img` | `string` | auto | Base URL for image assets |

### Methods

```js
tl.setRange(start, end);        // Set the selected window programmatically
tl.zoom(factor, centerDate);    // Zoom by factor around an optional center date
tl.setRangemarks(rangemarks);   // Replace the coloured range bands
```

### Events

```js
tl.on('set-range',       function (e) { /* e.start, e.end */ });
tl.on('temporary-range', function (e) { /* e.start, e.end — fired while dragging */ });
tl.on('hover',           function (e) { /* e.time */ });
tl.on('user-update-start', function (e) { /* e.type */ });
```

---

## Building from source

```bash
git clone https://github.com/redhog/storymode-timeline.git
cd storymode-timeline
npm install
npm run build   # produces dist/timeline-widget.{esm,umd,amd}.js
```

---

## License

GPL — see [LICENSE](LICENSE).
