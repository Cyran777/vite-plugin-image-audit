# vite-plugin-image-audit

一个 Vite 插件，用于扫描项目中未使用的图片并生成可视化 HTML 报告。

## 特性

- 🔍 **扫描** - 自动扫描项目中的图片资源
- 📊 **可视化报告** - 交互式 HTML 报告，支持图片预览
- 🗑️ **一键删除** - 直接从报告中删除未使用的图片
- 📋 **复制路径** - 快速复制图片路径
- 🔍 **搜索** - 按名称或路径过滤图片
- ⚡ **Vite 集成** - 无缝集成 Vite 开发服务器
- 🚀 **按需触发** - 通过 CLI 或环境变量触发

## 安装

```bash
npm install -D vite-plugin-image-audit
# 或
pnpm add -D vite-plugin-image-audit
# 或
yarn add -D vite-plugin-image-audit
```

## 使用方法

### 🚀 CLI 模式（推荐）

```bash
npx image-audit
```

或者添加到 `package.json`：

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "image-audit": "image-audit"
  }
}
```

运行：

```bash
npm run image-audit
# 或
pnpm image-audit
# 或
yarn image-audit
```

### CLI 选项

```bash
image-audit --port 8899 --open false --root ./src
```

| 选项 | 说明 | 默认值 |
|------|------|--------|
| `--port` | 报告服务器端口 | 8899 |
| `--open` | 是否自动打开浏览器 | true |
| `--root` | 项目根目录 | 当前目录 |
| `--searchDirs` | 代码搜索目录（逗号分隔） | src |
| `--assetDirs` | 资源扫描目录（逗号分隔） | src,public |
| `--output` | 输出 HTML 报告到文件 | (无) |

### 📦 Vite 插件模式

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

使用环境变量触发：

```bash
IMAGE_AUDIT=true npm run dev
```

### 配置选项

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

## 工作原理

默认情况下，插件**已禁用**，不会影响正常开发。

当使用 `IMAGE_AUDIT=true` 或 CLI 运行时：

1. **扫描** `assetDirs` 中的所有图片文件
2. **分析**代码文件以查找图片引用
3. **识别**未使用的图片（代码中未引用的图片）
4. **启动**可视化报告服务器

在 `http://localhost:8899`（或配置的端口）访问报告。

## 报告特性

可视化报告提供：

- **统计信息** - 总图片数、已使用数和未使用数
- **大小分析** - 删除未使用图片可节省的空间
- **图片预览** - 查看所有图片缩略图
- **标签导航** - 查看全部、已使用或未使用的图片
- **搜索** - 按名称或路径过滤
- **复制路径** - 点击复制图片路径到剪贴板
- **删除** - 一键删除未使用的图片

## 选项

| 选项 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `searchDirs` | `string[]` | `['src']` | 代码搜索目录 |
| `assetDirs` | `string[]` | `['src', 'public']` | 图片资源目录 |
| `imageExtensions` | `string[]` | `['.png', '.jpg', ...]` | 图片文件扩展名 |
| `codeExtensions` | `string[]` | `['.vue', '.js', ...]` | 代码文件扩展名 |
| `excludeDirs` | `string[]` | `['node_modules', ...]` | 排除目录 |
| `port` | `number` | `8899` | 报告服务器端口 |
| `open` | `boolean` | `true` | 是否自动打开浏览器 |
| `integrate` | `boolean` | `false` | 是否集成到 Vite 开发服务器 |
| `mountPath` | `string` | `'/__image-audit__'` | 集成模式下的挂载路径 |
| `disableAutoRun` | `boolean` | `true` | 是否禁用自动运行 |
| `apply` | `Plugin['apply']` | `'serve'` | Vite 插件应用过滤器 |

## 重要提示

⚠️ **警告**：检测基于启发式算法，某些图片可能：
- 在运行时动态加载
- 通过 CSS `background-image` 引用
- 在配置文件中使用

删除前请务必验证！

## 许可证

[MIT](./LICENSE)

---

**English Documentation**: [README.md](./README.md)
