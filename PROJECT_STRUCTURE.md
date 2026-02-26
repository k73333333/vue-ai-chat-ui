# 项目结构与开发指南

本文档详细描述了 `vue-ai-chat-ui` 项目的目录结构、文件组织方式以及开发流程，旨在帮助贡献者和维护者快速上手。

## 目录结构概览

```
vue-ai-chat-ui/
├── .vscode/               # VS Code 编辑器配置
├── dist/                  # 打包构建后的产物（发布到 NPM 的文件）
├── playground/            # 开发调试用的示例应用（Demo）
│   ├── assets/            # 示例应用的静态资源
│   ├── components/        # 示例应用的组件
│   ├── App.vue            # 示例应用的主组件
│   ├── main.ts            # 示例应用的入口文件
│   └── style.css          # 示例应用的全局样式
├── public/                # 公共静态资源（如图标等）
├── src/                   # 组件库核心源代码
│   ├── components/        # UI 组件源码
│   │   ├── ChatBox/       # 聊天框容器组件
│   │   │   └── ChatBox.vue
│   │   ├── ChatInput/     # 聊天输入框组件
│   │   │   └── ChatInput.vue
│   │   └── MessageBubble/ # 消息气泡组件（支持 Markdown）
│   │       └── MessageBubble.vue
│   └── index.ts           # 组件库统一导出入口
├── .gitignore             # Git 忽略文件配置
├── LICENSE                # 开源协议文件
├── README.md              # 用户使用文档（NPM 首页展示）
├── PROJECT_STRUCTURE.md   # 项目结构与开发指南（本文档，不发布到 NPM）
├── index.html             # 开发环境入口 HTML（指向 playground）
├── package.json           # 项目依赖与脚本配置
├── tsconfig.json          # TypeScript 基础配置
├── tsconfig.app.json      # 应用代码 TS 配置
├── tsconfig.node.json     # Node 环境 TS 配置
└── vite.config.ts         # Vite 构建配置（包含库模式配置）
```

## 核心目录详解

### 1. `src/` (源码目录)
这是组件库的核心代码所在，发布时会基于此目录进行构建。
- **`components/`**: 存放所有的 Vue 组件。
    - **`ChatBox`**: 负责展示消息列表，处理自动滚动、加载状态等逻辑。
    - **`ChatInput`**: 负责用户输入，支持文本多行输入、文件选择、快捷键发送（Enter 发送，Shift+Enter 换行）。
    - **`MessageBubble`**: 负责单条消息的渲染。集成了 `markdown-it` 和 `highlight.js`，支持 Markdown 格式渲染和代码高亮。支持流式输出的光标动画效果。
- **`index.ts`**: 库的入口文件，负责导出组件和安装函数（Vue 插件模式）。

### 2. `playground/` (演练场)
这是一个用于开发和测试组件库的独立 Vue 应用。
- 在开发过程中，`npm run dev` 会启动这个应用。
- 它直接引用 `src/` 下的组件，方便实时调试和预览修改效果。
- `App.vue` 中包含了一个完整的聊天模拟示例，包括模拟流式响应及 Markdown 内容展示。

### 3. `dist/` (构建产物)
执行 `npm run build` 后生成的目录，包含发布到 NPM 的文件。
- **`vue-ai-chat-ui.es.js`**: ES Module 格式的包（供现代构建工具使用）。
- **`vue-ai-chat-ui.umd.js`**: UMD 格式的包（供浏览器直接引用或旧版工具使用）。
- **`style.css`**: 组件库的样式文件。
- **`index.d.ts`**: TypeScript 类型定义文件。

## 开发流程

1.  **安装依赖**:
    ```bash
    npm install
    ```

2.  **启动开发服务器**:
    ```bash
    npm run dev
    ```
    这将启动 Playground 应用，你可以在浏览器中实时预览组件的修改。

3.  **构建库文件**:
    ```bash
    npm run build
    ```
    构建完成后，检查 `dist/` 目录下的文件是否符合预期。

4.  **类型检查**:
    构建过程会自动运行 `vue-tsc` 进行类型检查。

## 发布流程

1.  **更新版本号**:
    修改 `package.json` 中的 `version` 字段。

2.  **构建**:
    ```bash
    npm run build
    ```

3.  **发布到 NPM**:
    ```bash
    npm publish
    ```
    注意：`package.json` 中的 `files` 字段配置了仅发布 `dist` 目录，因此 `src`、`playground` 等源码目录不会被发布到 NPM。
