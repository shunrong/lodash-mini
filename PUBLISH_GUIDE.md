# 📦 NPM 发布指南

本文档详细介绍如何将 lime-lodash-demo 发布到 npm。

## 🚀 发布步骤

### 1. 准备工作

确保你已经有 npm 账户：
```bash
# 如果没有账户，先注册
npm adduser

# 如果已有账户，登录
npm login
```

### 2. 检查发布内容

```bash
# 查看将要发布的文件
npm pack --dry-run

# 实际生成压缩包进行检查
npm pack
tar -tzf lime-lodash-demo-1.0.0.tgz
rm lime-lodash-demo-1.0.0.tgz
```

### 3. 版本管理

```bash
# 查看当前版本
npm version

# 更新版本（会自动打 git tag）
npm version patch   # 1.0.0 -> 1.0.1 (修复)
npm version minor   # 1.0.0 -> 1.1.0 (新功能)
npm version major   # 1.0.0 -> 2.0.0 (破坏性更改)
```

### 4. 构建和测试

```bash
# 清理并重新构建
npm run clean
npm run build

# 运行测试
npm test

# 检查生成的文件
ls -la dist/
```

### 5. 发布到 npm

```bash
# 发布到 npm
npm publish

# 如果是第一次发布公开包
npm publish --access public
```

### 6. 验证发布

```bash
# 检查包是否已发布
npm info lime-lodash-demo

# 在新目录中测试安装
mkdir test-install && cd test-install
npm init -y
npm install lime-lodash-demo
node -e "console.log(require('lime-lodash-demo'))"
```

## 🔧 自动化发布脚本

在 `package.json` 中已配置了 `prepublishOnly` 脚本，它会在发布前自动：
1. 清理 dist 目录
2. 重新构建所有格式

## 📋 发布检查清单

- [ ] 代码已提交到 git
- [ ] 版本号已更新
- [ ] 构建产物正常生成
- [ ] 测试全部通过
- [ ] README.md 文档完整
- [ ] package.json 配置正确
- [ ] .npmignore 包含正确的排除规则

## 🌟 最佳实践

1. **语义化版本控制**：遵循 semver 规范
2. **测试优先**：发布前确保所有测试通过
3. **文档同步**：保持 README 和代码同步
4. **渐进发布**：可以先发布 beta 版本测试

## 🔄 更新发布

当需要更新包时：

```bash
# 1. 修改代码
# 2. 更新版本
npm version patch

# 3. 推送到 git（如果有远程仓库）
git push origin main --tags

# 4. 发布新版本
npm publish
```

## 📊 发布统计

发布后可以在以下地方查看统计：
- [npm 官网](https://www.npmjs.com/package/lime-lodash-demo)
- npm 下载统计
- GitHub（如果关联了代码仓库）

## ⚠️ 注意事项

1. **包名唯一性**：确保包名在 npm 上唯一
2. **版本不可重发**：相同版本号不能重复发布
3. **撤销限制**：发布后 72 小时内可以撤销
4. **许可证**：确保选择合适的开源许可证

## 🆘 故障排除

### 发布失败常见问题

1. **权限问题**：
   ```bash
   npm login
   npm whoami  # 确认登录用户
   ```

2. **包名冲突**：
   ```bash
   npm search lime-lodash-demo  # 检查是否已存在
   ```

3. **版本冲突**：
   ```bash
   npm version patch  # 增加版本号
   ```

4. **网络问题**：
   ```bash
   npm config set registry https://registry.npmjs.org/
   ```

---

🎉 恭喜！你已经学会了完整的 npm 包开发和发布流程！
