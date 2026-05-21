# vite-plugin-image-audit

A Vite plugin to find and remove unused images in your project with visual HTML report.

**中文文档 / Chinese Documentation**: [README.zh-CN.md](./README.zh-CN.md)

## Features

- 🔍 **Scan** - Automatically scan your project for image assets
- 📊 **Visual Report** - Interactive HTML report with image preview
- 🗑️ **One-click Delete** - Delete unused images directly from the report
- 📋 **Copy Path** - Copy image paths for quick reference
- 🔍 **Search** - Filter images by name or path
- ⚡ **Vite Integration** - Works seamlessly with Vite dev server
- 🚀 **On-demand** - Trigger via CLI or environment variable

## Installation

```bash
npm install -D vite-plugin-image-audit
# or
pnpm add -D vite-plugin-image-audit
# or
yarn add -D vite-plugin-image-audit
```

## Usage

### 🚀 CLI Mode (Recommended)

```bash
npx image-audit
```

Or add to `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "image-audit": "image-audit"
  }
}
```

Run:

```bash
npm run image-audit
# or
pnpm image-audit
# or
yarn image-audit
```

### CLI Options

```bash
image-audit --port 8899 --open false --root ./src
```

| Option | Description | Default |
|--------|-------------|---------|
| `--port` | Report server port | 8899 |
| `--open` | Auto-open browser | true |
| `--root` | Project root directory | current directory |
| `--searchDirs` | Comma-separated search directories | src |
| `--assetDirs` | Comma-separated asset directories | src,public |
| `--output` | Output HTML report to file | (none) |

### 📦 Vite Plugin Mode

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import imageAudit from 'vite-plugin-image-audit'

export default defineConfig({
  plugins: [
    imageAudit()
  ]
})
```

Trigger with environment variable:

```bash
IMAGE_AUDIT=true npm run dev
```

### With Options

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import imageAudit from 'vite-plugin-image-audit'

export default defineConfig({
  plugins: [
    imageAudit({
      searchDirs: ['src'],
      assetDirs: ['src', 'public'],
      imageExtensions: ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg'],
      codeExtensions: ['.vue', '.js', '.jsx', '.ts', '.tsx', '.css', '.scss'],
      excludeDirs: ['node_modules', 'dist', 'build'],
      port: 8899,
      open: true,
      integrate: false,
      mountPath: '/__image-audit__',
      disableAutoRun: true
    })
  ]
})
```

## How It Works

By default, the plugin is **disabled** and won't affect your normal development.

When you run with `IMAGE_AUDIT=true` or use CLI:

1. **Scan** all image files in your `assetDirs`
2. **Analyze** your code files to find image references
3. **Identify** unused images (images not referenced in code)
4. **Launch** a visual report server

Access the report at `http://localhost:8899` (or your configured port).

## Report Features

The visual report provides:

- **Statistics** - Total, used, and unused image counts
- **Size Analysis** - Potential savings from removing unused images
- **Image Preview** - See all images with thumbnails
- **Tab Navigation** - View all, used, or unused images
- **Search** - Filter by name or path
- **Copy Path** - Click to copy image path to clipboard
- **Delete** - Remove unused images with one click

## Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `searchDirs` | `string[]` | `['src']` | Directories to scan for code references |
| `assetDirs` | `string[]` | `['src', 'public']` | Directories to scan for image assets |
| `imageExtensions` | `string[]` | `['.png', '.jpg', ...]` | Image file extensions to scan |
| `codeExtensions` | `string[]` | `['.vue', '.js', ...]` | Code file extensions to scan |
| `excludeDirs` | `string[]` | `['node_modules', ...]` | Directories to exclude from scanning |
| `port` | `number` | `8899` | Port for the report server |
| `open` | `boolean` | `true` | Auto-open browser when server starts |
| `integrate` | `boolean` | `false` | Mount on Vite dev server instead of separate port |
| `mountPath` | `string` | `'/__image-audit__'` | Path for integrated mode |
| `disableAutoRun` | `boolean` | `true` | Disable automatic scan on dev server start |
| `apply` | `Plugin['apply']` | `'serve'` | Vite plugin apply filter |

## Important Notes

⚠️ **Warning**: The detection is heuristic-based. Some images may be:
- Loaded dynamically at runtime
- Referenced via CSS `background-image`
- Used in configuration files

Always verify before deleting images!

## License

[MIT](./LICENSE)
