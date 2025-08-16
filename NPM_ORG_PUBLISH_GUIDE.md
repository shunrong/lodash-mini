# 📦 NPM 组织包发布指南

本文档详细介绍如何将 `@hilime/lodash-mini` 发布到 npm 组织下。

## 🏢 npm 组织包发布流程

### 0. 配置 npm registry（重要！）

如果你的 npm 指向国内镜像，需要先切换到官方站点：

```bash
# 检查当前 registry
npm config get registry

# 如果显示的是国内镜像（如 https://registry.npmmirror.com/）
# 需要切换到官方站点
npm config set registry https://registry.npmjs.org/

# 确认已切换成功
npm config get registry
# 应该显示：https://registry.npmjs.org/
```

### 1. 准备 npm 组织

#### 检查/创建组织
```bash
# 登录 npm
npm login

# 检查你的组织
npm org ls hilime

# 如果组织不存在，需要在 npm 网站创建
# 访问: https://www.npmjs.com/org/create
```

#### 验证组织权限
```bash
# 检查你在组织中的角色
npm org ls hilime --json

# 确保你有发布权限 (owner 或 admin)
npm whoami
```

### 2. 包配置说明

我们已经配置好了以下关键设置：

#### package.json 配置
```json
{
  "name": "@hilime/lodash-mini",
  "publishConfig": {
    "access": "public"
  }
}
```

关键配置说明：
- **`@hilime/lodash-mini`**: 组织包名格式 `@组织名/包名`
- **`publishConfig.access`**: 设置为 `public` 允许公开访问
- 如果不设置 `access: public`，组织包默认为私有包（需要付费）

### 3. 发布前检查

```bash
# 检查将要发布的文件
npm pack --dry-run

# 验证包名是否可用
npm info @hilime/lodash-mini

# 应该返回 404 错误（表示包名可用）
```

### 4. 发布到组织

```bash
# 确保构建是最新的
npm run clean
npm run build

# 发布到组织
npm publish

# 第一次发布如果遇到权限问题，可以明确指定
npm publish --access public
```

### 5. 验证发布

```bash
# 检查包信息
npm info @hilime/lodash-mini

# 测试安装
mkdir test-org-install && cd test-org-install
npm init -y
npm install @hilime/lodash-mini

# 测试使用
node -e "
const { isArray, chunk } = require('@hilime/lodash-mini');
console.log('isArray([1,2,3]):', isArray([1,2,3]));
console.log('chunk([1,2,3,4], 2):', chunk([1,2,3,4], 2));
"
```

## 🔄 组织包的特殊操作

### 版本更新
```bash
# 更新版本（与普通包相同）
npm version patch
npm publish
```

### 权限管理
```bash
# 添加成员到组织
npm org set hilime username developer

# 移除成员
npm org rm hilime username

# 查看组织成员
npm org ls hilime
```

### 包权限管理
```bash
# 添加维护者到特定包
npm owner add username @hilime/lodash-mini

# 查看包的维护者
npm owner ls @hilime/lodash-mini
```

## 📊 与普通包的区别

| 特性 | 普通包 | 组织包 |
|------|--------|--------|
| 包名格式 | `package-name` | `@org/package-name` |
| 默认访问权限 | public | private（需要设置 public） |
| 安装命令 | `npm install package-name` | `npm install @org/package-name` |
| 导入方式 | `require('package-name')` | `require('@org/package-name')` |
| 命名空间 | 全局 | 组织隔离 |

## 🌟 组织包的优势

1. **命名空间隔离**：避免包名冲突
2. **品牌统一**：所有包都在组织名下
3. **权限管理**：可以统一管理团队权限
4. **专业形象**：显示更专业的包管理

## ⚠️ 注意事项

### 发布权限
- 确保你是组织的 owner 或 admin
- 如果是 developer，需要组织 owner 给予发布权限

### 访问权限
- 组织包默认是私有的
- 必须设置 `"access": "public"` 才能公开访问
- 私有包需要 npm 付费订阅

### 包名规范
- 组织包名必须以 `@组织名/` 开头
- 包名部分遵循 npm 包名规范（小写、连字符、无空格）

## 🆘 常见问题

### 1. 发布失败："403 Forbidden"
```bash
# 检查登录状态
npm whoami

# 检查组织权限
npm org ls hilime

# 重新登录
npm logout
npm login
```

### 2. 包无法安装："404 Not Found"
```bash
# 检查包名是否正确
npm info @hilime/lodash-mini

# 确认发布是否成功
# 访问: https://www.npmjs.com/package/@hilime/lodash-mini
```

### 3. 权限问题
```bash
# 如果没有组织权限，联系组织 owner
# 或者在 npm 网站上申请加入组织
```

## 🚀 发布脚本

创建自动化发布脚本：

```bash
#!/bin/bash
# publish-org.sh

echo "🚀 发布 @hilime/lodash-mini 到 npm..."

# 检查登录状态
if ! npm whoami > /dev/null 2>&1; then
    echo "❌ 请先登录 npm: npm login"
    exit 1
fi

# 检查组织权限
if ! npm org ls hilime > /dev/null 2>&1; then
    echo "❌ 没有 hilime 组织权限"
    exit 1
fi

# 清理和构建
npm run clean
npm run build

# 运行测试
npm test

# 发布
npm publish --access public

echo "✅ 发布完成！"
echo "📦 包地址: https://www.npmjs.com/package/@hilime/lodash-mini"
```

---

## 🌐 通过 npm 官网发布的方式

### 方案一：官网 + 命令行混合（推荐）

1. **在 npm 官网管理组织**：
   - 访问：https://www.npmjs.com/
   - 登录你的账户
   - 创建组织：https://www.npmjs.com/org/create
   - 管理组织成员和权限

2. **使用命令行发布**（确保 registry 指向官方站点）：
   ```bash
   npm login
   npm publish --access public
   ```

### 方案二：GitHub Actions 自动发布

我们已经为你创建了 `.github/workflows/npm-publish.yml` 文件。

设置步骤：
1. **在 npm 官网获取 Access Token**：
   - 访问：https://www.npmjs.com/settings/tokens
   - 创建新的 "Automation" token
   - 复制 token

2. **在 GitHub 仓库设置 Secret**：
   - 进入你的 GitHub 仓库
   - Settings → Secrets and variables → Actions
   - 添加新的 secret：`NPM_TOKEN`（值为你的 npm token）

3. **发布新版本**：
   ```bash
   # 更新版本并创建 git tag
   npm version patch
   
   # 推送代码和标签到 GitHub
   git push origin main --tags
   ```

GitHub Actions 会自动构建并发布到 npm！

### 方案三：手动上传（不推荐）

npm 官网本身不支持直接上传包文件，但你可以：
1. 本地构建包：`npm pack`
2. 生成 `.tgz` 文件
3. 使用命令行发布：`npm publish 包名.tgz`

## 📱 npm 官网管理界面

发布后，你可以在 npm 官网管理你的包：
- 包页面：https://www.npmjs.com/package/@hilime/lodash-mini
- 组织管理：https://www.npmjs.com/org/hilime
- 下载统计、版本管理等

🎉 现在你已经了解了如何通过官网和自动化方式发布 npm 组织包！
