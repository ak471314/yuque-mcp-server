# 更新日志

## [1.0.0] - 2025-10-12

### 新增
- 🎉 首次发布语雀MCP服务器
- ✨ 支持用户信息获取
- ✨ 支持知识库管理
- ✨ 支持文档CRUD操作
- ✨ 支持文档搜索
- 🔧 完整的TypeScript类型支持
- 📚 详细的文档和示例

### 支持的功能
- 获取用户信息 (`yuque_get_user`)
- 获取知识库列表 (`yuque_get_repos`)
- 获取文档列表 (`yuque_get_docs`)
- 获取文档详情 (`yuque_get_doc`)
- 创建文档 (`yuque_create_doc`)
- 更新文档 (`yuque_update_doc`)
- 删除文档 (`yuque_delete_doc`)
- 搜索文档 (`yuque_search_docs`)

### 系统要求
- Node.js 18+
- 语雀API Token

### 安装方法
```bash
npm install yuque-mcp-server
```

### 使用方法
```bash
YUQUE_TOKEN=your_token npx yuque-mcp-server
```