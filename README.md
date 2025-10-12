# Yuque MCP Server

语雀MCP服务器，提供与语雀API集成的工具，支持文档管理、搜索和知识库操作。

## 功能特性

- 🔐 用户认证和信息获取
- 📚 知识库管理
- 📄 文档创建、读取、更新、删除
- 🔍 文档搜索
- 🏷️ 支持Markdown、Lake、HTML格式

## 安装

```bash
npm install
npm run build
```

## 配置

1. 获取语雀API Token：
   - 登录语雀
   - 进入：账户设置 → 开发者设置 → API Token
   - 创建新的Token并复制

2. 设置环境变量：
   ```bash
   export YUQUE_TOKEN="你的语雀API令牌"
   ```

## 使用方法

### 作为MCP服务器运行

```bash
npm start
```

### 配置到Claude

使用以下命令添加到Claude MCP配置：

```bash
claude mcp add-json yuque '{
  "command": "node",
  "args": ["h:/github/3dwebtest/yuque-mcp-server/dist/index.js"],
  "env": {
    "YUQUE_TOKEN": "你的语雀API令牌"
  }
}'
```

## API工具

该MCP服务器提供以下工具：

### yuque_get_user
获取当前用户信息

### yuque_get_repos
获取知识库列表
- `userId` (可选): 用户ID

### yuque_get_docs
获取文档列表
- `repoId` (必需): 知识库ID
- `limit` (可选): 返回数量限制
- `offset` (可选): 偏移量

### yuque_get_doc
获取文档详情
- `docId` (必需): 文档ID

### yuque_create_doc
创建新文档
- `repoId` (必需): 知识库ID
- `title` (必需): 文档标题
- `content` (必需): 文档内容
- `format` (可选): 文档格式 (markdown/lake/html)

### yuque_update_doc
更新文档
- `docId` (必需): 文档ID
- `title` (可选): 文档标题
- `content` (可选): 文档内容
- `format` (可选): 文档格式

### yuque_delete_doc
删除文档
- `docId` (必需): 文档ID

### yuque_search_docs
搜索文档
- `query` (必需): 搜索关键词
- `repoId` (可选): 知识库ID

## 开发

```bash
# 开发模式
npm run dev

# 构建
npm run build
```

## 许可证

MIT