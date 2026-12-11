# @runsnip/icons

RunSnip's icons. Each is a module of its own holding only its drawing — the elements inside its `<svg>` — so it can
be drawn anywhere: as an SVG string, a DOM element, or a React component, on a server as in a browser. An app bundles
only the icons it imports.

Every icon, its forms and the code to draw it: **[icons.runsnip.net](https://icons.runsnip.net)**.

```ts
import { BoldIcon, toSvg, createElement } from "@runsnip/icons";

toSvg(BoldIcon, { size: 16 });          // '<svg …>…</svg>' — a string: a route handler, an email, a file
createElement(BoldIcon, { size: 16 });  // an <svg> element — a plain page, Angular, Vue, the office artifacts
```

```tsx
import { BoldIcon } from "@runsnip/icons/react";      // no hooks: renders in Server Components
<BoldIcon size={16} className="text-muted" />

import { DynamicIcon } from "@runsnip/icons/react/dynamic";
<DynamicIcon name="bold" />                             // loaded by name the first time it is shown

import { loadIcon } from "@runsnip/icons/dynamic";     // in a Server Component: loaded before rendering
import { Icon } from "@runsnip/icons/react";
<Icon icon={await loadIcon("bold")} />
```

- **One icon, one module:** `@runsnip/icons/icons/bold` is a few hundred bytes; `iconNames` (from
  `@runsnip/icons/dynamic`) lists every name `loadIcon` and `DynamicIcon` take (kebab-case, the module's file name).
- **Tree-shakable:** the package has no side effects (`"sideEffects": false`), so a bundle of `@runsnip/icons` or
  `@runsnip/icons/react` keeps only the icons it uses, in one output. Loading by name lives apart, in
  `@runsnip/icons/dynamic`: it can reach every icon, so a bundler splits it into a chunk per icon — import it only
  where names come from data. Without the root at all: one icon's module and the renderers,
  `import { BoldIcon } from "@runsnip/icons/icons/bold"; import { toSvg } from "@runsnip/icons/render";`.
- **The set's stance:** a stroked mark on a 24-unit square, round ends and joins, stroke 2 (`DEFAULTS`). `size`,
  `color` (the stroke's, or the fill's for a filled mark), `strokeWidth` and any attribute can be given.
- **React** is an optional peer. A component takes an `<svg>`'s props and `size`, `color`, `viewBox`.

## In Next.js

Whatever is rendered — a layout, a page, a Server Component or a client one — takes the component. It has no hooks,
so a Server Component renders it to HTML and nothing of it reaches the browser's bundle. `toSvg` is not for JSX: it
returns a string, which JSX would only take through `dangerouslySetInnerHTML`.

```tsx
// app/layout.tsx — a Server Component
import { RunSnipMark, RunSnipWordmark } from "@runsnip/icons/react";

<a href="/" aria-label="RunSnip">
  <RunSnipMark size={24} />
  <RunSnipWordmark size={18} />   {/* wider than tall: size is its height, the width follows (90.49) */}
</a>
```

The string is for what Next serves as a file rather than renders — the app's icon, from an app's coloured mark:

```ts
// app/icon.tsx
import { DocxBrandColorIcon, toSvg } from "@runsnip/icons";

export const contentType = "image/svg+xml";

export default function Icon() {
  return new Response(toSvg(DocxBrandColorIcon, { size: 32 }), { headers: { "Content-Type": contentType } });
}
```


## From a CDN, in any page

A UMD build holds every icon, for a page with no build step: `dist/icons.umd.min.js` (359 KB, 94 KB gzipped), what
the bare package URL serves, and `icons.umd.js` to read. It stays apart from the ES modules, so a bundler never takes
it. Any element carrying `data-rs-icon` becomes the icon's `<svg>` once the page has loaded:

```html
<script src="https://cdn.jsdelivr.net/npm/@runsnip/icons@0.5"></script>

<i data-rs-icon="bold"></i>
<span data-rs-icon="chevron-right" data-rs-size="16" class="muted" aria-label="Next"></span>
<i data-rs-icon="run-snip-wordmark" data-rs-size="20"></i>
```

| Attribute | |
| --- | --- |
| `data-rs-icon` | the icon, by its file name (`bold`, `chevron-right`) or an alias's (`loader2`) |
| `data-rs-size` | px; for a logo wider than tall, its height |
| `data-rs-color` | the stroke's colour (the fill's for a filled mark); the text's colour otherwise |
| `data-rs-stroke-width` | the stroke's width |
| `data-rs-file`, `data-rs-folder` | in place of `data-rs-icon`: a file's or folder's name, drawn as its kind (Files and folders) |
| `data-rs-form`, `data-rs-open`, `data-rs-colored` | the form (`glyph`, `file`, `folder`), a folder open, the kind's own colour |

Every other attribute — `class`, `id`, `style`, `aria-*`, `data-*` — moves onto the `<svg>`. With `aria-label`,
`aria-labelledby` or `title` the icon is an image with that name; without, it is decoration, hidden from assistive
technology. An unknown name leaves the element as it is and says so once in the console.

HTML put in after the page loaded — fetched, templated — is drawn by `RunSnipLoad`:

```js
container.innerHTML = await (await fetch("/fragment")).text();
RunSnipLoad(container);        // or RunSnipLoad("#panel"); RunSnipLoad() draws the whole page; returns how many
```

Or the script tag says what it should do by itself: `data-rs-observe` draws elements as they are added, with no
call; `data-rs-manual` leaves even the first pass to the page. `window.RunSnipIcons` holds the rest: `icons` and
`names`, `render(element)`, `resolve({ name, file, folder, form, open, colored })`, `iconForm`, `fileKindOf`, `folderKindOf`, `kindColor`, `toSvg`, `createElement`, and `apps` (`RUNSNIP_APPS`). Under AMD (`define`) the same object is
the module's value, and no global is set. Node and bundlers take the ES modules.

What the set holds, without the drawings — each icon's name, set, aliases and meaning, and a kind's colour and the
names it matches — is `dist/catalog.json`, beside the UMD build, for a catalogue or a picker:
`https://cdn.jsdelivr.net/npm/@runsnip/icons@0.5/dist/catalog.json`.

## The rules every icon is drawn to

Every icon sits inside the field — x and y between 3.5 and 20.5 — so none looks larger than another at the same size;
rectangles, circles and straight lines on that grid wherever an abstraction says it better than a picture, and an
object only where the object is itself the sign (an envelope is mail, a padlock is locked); a wide, squared stance,
the wordmark's; exactly one emphatic motif per mark — filled, or thickened (`stroke-width` 2.6) where the telling part
is a line — and that motif is the small part: it emphasises the shape that carries the meaning, never becomes or covers
it.

## Filled and outline

A mark whose meaning is a state — starred, pinned, locked — comes in both: `StarIcon` (starred) and `StarOutlineIcon`
(not yet), and likewise Square, Lock, Unlock, Folder, Folders, Cloud, Pin, Lightbulb, Trash, Pencil, Mic, Shield,
ThumbsUp, Bug, Wrench, Plug, BookOpen, Layers, Sparkles, Play and Pause. The outline twin is the same shape, drawn a
unit smaller so the two weigh the same; where the shape has a small part (a padlock's keyhole, a pin's needle) that
part is its mark, and a bare shape (a square, a star, a cloud, a shield, play, pause) is exempt from the one-motif
rule, as `GLYPHS` says.

## Files and folders

Every icon Material Icon Theme gives a file or a folder is redrawn here — 679 kinds: languages, frameworks, tools,
config files, the folders projects keep — one glyph each, drawn to the set's rules, with its own colour and the names
it matches as the theme matches them (icons.json's `color`, `extensions`, `fileNames`, `folderNames`). Each kind
comes as icons of its own, made from its glyph and never drawn apart (`scripts/file-forms.mjs`), imported by name:

| | The text's colour | Its own colour, fixed |
| --- | --- | --- |
| the glyph | `ReactIcon` | `ReactColorIcon` |
| a file: a page, the glyph at its bottom-right corner | `ReactFileIcon` | `ReactFileColorIcon` |
| a folder carrying the glyph likewise | `ReactFolderIcon` | `ReactFolderColorIcon` |
| the folder open | `ReactFolderOpenIcon` | `ReactFolderOpenColorIcon` |

```tsx
import { ReactFileIcon, ReactFolderColorIcon } from "@runsnip/icons/react";

<ReactFileIcon size={16} />           // the text's colour
<ReactFolderColorIcon size={16} />    // React's own colour: a colour given here changes nothing inside it
```

By name — `react`, `react-file`, `react-folder-open-color` — the same icons come from `loadIcon`, `<Icon name>` and a
page's `data-rs-icon`; the UMD build makes them from the glyph when asked, so it carries the drawings only.

A tree that knows its files' names rather than their kinds takes the kind from the name, as the theme does: the
whole name (`package.json`), kept with its folder first where the theme keeps it so (`.config/babelrc`), then a
pattern (`vite.config.*`), then the longest extension (`a.d.ts` before `.ts`); a folder by its name, bare of the marks
put round it (`_src`, `.src`, `__src__` are `src`). A file of no known kind is a plain page, a folder of none a plain
folder:

```tsx
import { Icon } from "@runsnip/icons/react";

<Icon file="src/Button.test.tsx" form="file" colored />
<Icon folder="node_modules" open />
```

Outside React, `fileKindOf(name)` and `folderKindOf(name)` give the kind (the glyph's file name) and
`resolveIcon(icons, request)` the icon; a page with the CDN script writes `data-rs-file="index.ts"`,
`data-rs-folder="src"`, with `data-rs-form`, `data-rs-open`, `data-rs-colored`. Drawing by name holds every glyph and
every name (the UMD build: 359 KB, 94 KB gzipped — where the theme's separate SVG files are 1,250 requests and
5 MB); an app that draws only a few takes their components by import instead.

A framework, language or service is drawn in RunSnip's own strokes; a company's own logo is not (below): a kind that
stands for one is drawn as what the file does — `.github` is `repo-config`, `vercel.json` is `deployment`.

## RunSnip's apps

Each RunSnip app has a mark in two forms, in one frame so they read as one family: `CodeBrandIcon`, `DocxBrandIcon`
and the rest draw in the text's colour like every icon; `CodeBrandColorIcon` and the rest are the same drawings on the
app's own colour, in white — a tile that reads on a light page and a dark one. The colours are in `RUNSNIP_APPS`, for
an app to use wherever it stands for itself:

| App | Mark | Colour | White on it |
| --- | --- | --- | --- |
| Code | `CodeBrandIcon` | `#008774` | 4.45:1 |
| Finder | `FinderBrandIcon` | `#52657D` | 5.97:1 |
| Media | `MediaBrandIcon` | `#B52CA1` | 5.47:1 |
| Story | `StoryBrandIcon` | `#C94E0C` | 4.59:1 |
| Docx | `DocxBrandIcon` | `#2F6BE8` | 4.78:1 |
| Xlsx | `XlsxBrandIcon` | `#13915A` | 4.02:1 |
| Pptx | `PptxBrandIcon` | `#C26F00` | 3.77:1 |
| PDF | `PdfBrandIcon` | `#D63A3F` | 4.63:1 |
| Forms | `FormsBrandIcon` | `#7550E0` | 5.28:1 |
| Composer | `ComposerBrandIcon` | `#5F7F00` | 4.64:1 |
| VAudio | `VAudioBrandIcon` | `#CD2E73` | 4.96:1 |
| Page | `PageBrandIcon` | `#0080A3` | 4.55:1 |
| Portfolio | `PortfolioBrandIcon` | `#8C39BC` | 6.13:1 |
| Resume | `ResumeBrandIcon` | `#8F6B09` | 4.91:1 |
| Twin | `TwinBrandIcon` | `#4A57D4` | 5.83:1 |
| Lenkit | `LenkitBrandIcon` | `#3E8A1C` | 4.32:1 |

The hues are spread round the wheel so no two apps share one; Finder, the files every app keeps, is the one quiet
slate. `CodeAppIcon`, `FinderAppIcon` and the others of the app set are a launcher's glyphs, without the frame.

The coloured marks are made from the plain ones (`scripts/brand-colors.mjs`), never drawn apart, so the two cannot
drift; the audit holds each to its plain mark's drawing.

### Terrarium

Terrarium, the local stand-in for cloud services, keeps its own mark: a cloud under a bell jar, from its brand
(`terrarium/brand/logo/final`). The icons are its small cut — the cut its guidelines give for 32 px and below, with
thicker glass and a bigger knob — scaled into the set's field, one shape filled even-odd, not redrawn.

| Icon | Colour | For |
| --- | --- | --- |
| `TerrariumMark` | the text's | anywhere the text's colour is right |
| `TerrariumMarkColor` | terracotta `#C1502E` | light grounds (4.71:1 on white) |
| `TerrariumMarkOnDark` | light terracotta `#E8805F` | dark grounds, `#15171A` or darker (6.57:1) |
| `TerrariumTile` | the text's | the app icon in the brand frame |
| `TerrariumTileColor` | paper `#F4F1EC` on terracotta | the app icon, as `terrarium-app-icon.svg` draws it |

## No other company's logo

The set holds RunSnip's own marks (the wordmark, the mark) and no other company's — not Google's, GitHub's or any
sign-in provider's. A logo is a trademark with its owner's rules (colours, clear space, minimum size, never redrawn),
which a set that recolours and resizes every icon would invite people to break; a licence on this package would read
as one on the logo, which RunSnip cannot give; and a logo changes when its owner says so. An app that shows one — a
"Sign in with Google" button — uses the owner's own asset, as the owner's guidelines ask.

## Names in each language

`@runsnip/icons/names` gives each icon a person picks a name in English and in Vietnamese, keyed by its file name:
what a picker shows (a tooltip, an accessible name, what a search finds) and the alternative text an app writes when
it puts the icon in a document. The brand, app and file-kind marks are names of their own and have none.

```ts
import { ICON_NAMES, iconName } from "@runsnip/icons/names";

iconName("arrow-right", "vi"); // "Mũi tên phải"
iconName("arrow-right");       // "Arrow right" (English for any other language)
```

Each Vietnamese name is listed in `names-glossary.json` with its status: "unverified" until a source (Microsoft's
terminology, a support page) is found, then "verified" with that source written beside it.

## Releasing

1. Bump `version` in `package.json` and `package-lock.json`, add a "What <version> added" section below, and run
   `npm run typecheck && npm test && npm run build && npm run check-tarball`.
2. Push a tag `v<version>`: `.github/workflows/publish.yml` publishes it through npm's Trusted publishing (provenance
   signed; no npm token anywhere).
3. The catalogue site, [icons.runsnip.net](https://icons.runsnip.net), is this repository's `site/index.html`. It loads
   the package from jsDelivr as `@runsnip/icons@0` (the newest 0.x), so a release reaches it on its own — never pin
   a version there (a test refuses one). Only a change to the page itself needs a deploy: copy `site/index.html` into
   the RunSnip project `runsnip-icons` (its `index.html`), which is shared at icons.runsnip.net.

## What 0.5.0 added

The brand marks of two new apps, each plain (in the text's colour) and in its own colour: `TwinBrandIcon` and
`TwinBrandColorIcon`, `LenkitBrandIcon` and `LenkitBrandColorIcon`. Nothing else changed: every other drawing is the
one 0.4.0 shipped.

## What 0.4.0 added

0.4.0 holds two sets of marks drawn for RunSnip's apps, released together:

- **The operations marks** (`set: "ops"`), for `runsnip serve`: rollback, version, logs, backup, env, doctor, cpu, ram,
  jobs, graph, proxy, cache, bucket, registry; deploy, stacks and node as aliases.
- **The office marks**, for the Docs and PDF ribbons: endnote, different first page, odd and even pages, line numbers
  and suppressing them, delete comment, accessibility, delete table, caption, cross-reference, show markup, a table's
  header row, total row, first and last column and banded rows and columns, repeat header rows, column break, drop
  cap, orientation, hyphenation, line style and weight, styles and a new style, repeating section, merge field; for
  PDF a squiggly underline, a combo box, a signature field and the continuous, two-page and cover views; and the
  equation structures (fraction, script, radical, integral, bracket, accent, limit, operator, matrix).

## Adding an icon

Write `icons/<name>.ts` (its drawing, with SVG's attribute names), list it in `icons.json`, run `npm run generate`
(index, dynamic loading, the React components), and record the new hash the tests ask for. An icon a person picks
also gets its names in `names.ts` and `names-glossary.json`; a test refuses one without them.

## Licence

MIT — the icons are free to use, change and ship, in any product. The licence covers copyright only: the RunSnip name
and the brand set's marks (`RunSnipMark`, `RunSnipWordmark`, every `*BrandIcon` and `*BrandColorIcon`, the `Terrarium*` marks) are RunSnip's
trademarks, to be used in referring to RunSnip and its apps, never to pass another product off as RunSnip's.
