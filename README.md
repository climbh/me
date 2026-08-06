# 个人作品与笔记

一个使用 Vue 3、Vite、TypeScript 与 Markdown 构建的静态个人站点。包含首页时间线、分类作品目录、按年份归档的笔记列表、照片日记，以及两类内容详情页。

> 当前姓名、简介、邮箱、作品和笔记均为示例内容，请在发布前替换。

## 开始使用

需要 Node.js 22+ 与 pnpm。

```bash
pnpm install
pnpm dev
```

常用命令：

```bash
pnpm typecheck   # TypeScript 检查
pnpm build       # 生产构建
pnpm preview     # 本地预览 dist
```

个人资料集中在 `src/site.ts`，修改这里即可替换姓名、身份、简介和邮箱。

## 添加内容

### 照片

照片日记的数据集中在 `src/lib/photos.ts`。把本地图片放进 `public/photos/`，然后将 `image` 写成 `/photos/文件名.jpg` 即可，不需要外部图片 URL。新增条目时再填写日期、地点、说明、替代文本以及图片的原始 `width`、`height`；宽高用于等高行相册计算比例。

#### 受限照片

在照片条目中添加 `restricted: true`，该照片在解锁前不会渲染真实的 `<img>` 或 `src`：

```ts
{
  image: '/photos/private-photo.jpg',
  restricted: true,
}
```

默认演示密码为六位数字 `202608`。输入界面始终固定显示六个密码格，不通过输入格数量展示真实密码长度；实际密码可以设置为 1–6 位数字，输入匹配时会自动解锁。用下面的命令生成新密码的 SHA-256 摘要，再替换 `src/lib/photoAccess.ts` 中的 `PHOTO_PASSWORD_SHA256`，无需修改输入格数量：

```bash
printf %s '你的新密码' | shasum -a 256
```

这是适用于静态站点的界面级访问限制，并非服务器鉴权。图片文件仍在公开部署目录中；真正敏感的照片应存放在需要登录或签名 URL 的私有存储中。

### 作品

在 `src/content/works/<分类>/` 中新建 Markdown。父目录名会自动成为作品分类，文件名会成为永久链接：

```text
src/content/works/产品设计/my-project.md
→ /works/my-project
```

### 笔记

在 `src/content/notes/` 中新建 Markdown。笔记页会根据日期自动按年份倒序分组：

```text
src/content/notes/my-note.md
→ /notes/my-note
```

两类内容使用相同且必要的 Frontmatter：

```markdown
---
title: 内容标题
date: 2025-02-06
summary: 用于列表页和详情页开头的简短说明。
toc: true
---

从这里开始写 Markdown 正文。
```

- 日期必须为 `YYYY-MM-DD`。
- 文件名建议只使用小写英文、数字和连字符。
- 文件名即 URL slug；内容发布后不要随意修改。
- 支持标题、列表、引用、链接、图片、表格与代码高亮。
- Markdown 被视为站点作者维护的可信内容，请勿直接放入来源不明的 HTML。

详情页默认显示正文目录。需要关闭某篇内容的目录时，在 Frontmatter 中设置：

```markdown
toc: false
```

作品还支持可选的 `link` 字段。省略时点击作品会进入 Markdown 详情页；填写后会直接跳转到对应地址：

```markdown
---
title: 在线工具
date: 2025-02-06
summary: 一个可以直接使用的在线工具。
link: https://example.com
---
```

- `http://` 或 `https://` 外链会在新标签页打开。
- `/demo` 等站内路径会通过 Vue Router 在当前页面跳转。

## 部署

执行 `pnpm build` 后，静态文件位于 `dist/`。

- **Vercel**：仓库已包含 `vercel.json`，导入项目后使用默认 Vite 配置即可。
- **Netlify**：仓库已包含 `public/_redirects`；构建命令使用 `pnpm build`，发布目录使用 `dist`。

两份配置都会将直接访问的详情 URL 回退至 Vue 应用，由 Vue Router 完成页面匹配。

## 主题

导航右侧按钮可手动切换亮色与深色。选择保存在浏览器 `localStorage`；首次访问会读取系统主题偏好。站点色彩、排版和间距集中在 `src/styles/main.css` 的 CSS 变量中。
