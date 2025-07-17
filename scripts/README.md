# WordPress 管理员密码恢复工具

这个工具包提供了多种方式来恢复WordPress管理员密码，适用于忘记密码的情况。

## 🚀 快速开始

### 方法一：使用命令行工具（推荐）

1. **安装依赖**
```bash
npm install mysql2 bcryptjs
```

2. **配置数据库连接**
编辑 `scripts/config.js` 文件，修改数据库配置：
```javascript
database: {
  host: 'localhost',           // 您的数据库主机
  user: 'your_db_user',        // 您的数据库用户名
  password: 'your_db_password', // 您的数据库密码
  database: 'your_wordpress_db' // 您的WordPress数据库名
}
```

3. **运行密码重置工具**
```bash
node scripts/wordpress-password-reset.js
```

4. **按照提示操作**
- 选择 "1" 重置管理员密码
- 输入管理员用户名和邮箱
- 设置新密码
- 确认密码

### 方法二：使用Web界面

1. **启动开发服务器**
```bash
npm run dev
```

2. **访问密码恢复页面**
打开浏览器访问：`http://localhost:3000/admin-password-recovery`

3. **按照界面提示操作**
- 输入管理员信息
- 验证身份
- 设置新密码

## 📋 功能特性

### 命令行工具功能
- ✅ 验证管理员身份
- ✅ 密码强度检查
- ✅ 安全密码重置
- ✅ 查看所有管理员用户
- ✅ 交互式操作界面

### Web界面功能
- ✅ 美观的用户界面
- ✅ 分步骤操作流程
- ✅ 实时表单验证
- ✅ 密码强度提示
- ✅ 恢复代码生成

## 🔧 配置说明

### 数据库配置
在 `scripts/config.js` 中配置您的WordPress数据库信息：

```javascript
database: {
  host: 'localhost',           // 数据库服务器地址
  port: 3306,                  // 数据库端口
  user: 'wordpress_user',      // 数据库用户名
  password: 'wordpress_password', // 数据库密码
  database: 'wordpress_db',    // WordPress数据库名
  charset: 'utf8mb4',          // 字符集
  timezone: '+00:00'           // 时区
}
```

### 安全配置
```javascript
security: {
  minPasswordLength: 8,        // 密码最小长度
  requireUppercase: true,      // 需要大写字母
  requireLowercase: true,      // 需要小写字母
  requireNumbers: true,        // 需要数字
  requireSpecialChars: true,   // 需要特殊字符
  recoveryCodeLength: 6,       // 恢复代码长度
  recoveryCodeExpiry: 30       // 恢复代码有效期(分钟)
}
```

## 🛠️ 故障排除

### 常见问题

1. **数据库连接失败**
   - 检查数据库配置是否正确
   - 确认数据库服务是否运行
   - 验证用户名和密码

2. **用户验证失败**
   - 确认用户名和邮箱是否正确
   - 检查用户是否有管理员权限
   - 确认用户账户未被禁用

3. **密码重置失败**
   - 检查密码是否符合强度要求
   - 确认数据库写入权限
   - 查看错误日志

### 获取数据库信息

如果您不知道WordPress数据库配置，可以：

1. **查看 wp-config.php 文件**
```php
// 在WordPress根目录的wp-config.php文件中查找：
define('DB_NAME', 'your_database_name');
define('DB_USER', 'your_database_user');
define('DB_PASSWORD', 'your_database_password');
define('DB_HOST', 'your_database_host');
```

2. **使用phpMyAdmin**
- 登录phpMyAdmin
- 查看数据库列表
- 找到WordPress数据库

3. **联系主机提供商**
- 获取数据库连接信息
- 确认数据库访问权限

## 🔒 安全注意事项

1. **保护数据库凭据**
   - 不要将数据库密码提交到版本控制
   - 使用环境变量存储敏感信息
   - 定期更换数据库密码

2. **限制访问权限**
   - 只给必要的用户数据库访问权限
   - 使用强密码
   - 定期备份数据库

3. **监控异常活动**
   - 检查数据库访问日志
   - 监控密码重置活动
   - 设置登录失败告警

## 📝 使用示例

### 重置特定用户密码
```bash
# 运行工具
node scripts/wordpress-password-reset.js

# 选择选项 1
# 输入用户名: admin
# 输入邮箱: admin@nis.ac.th
# 输入新密码: MySecurePass123!
# 确认密码: MySecurePass123!
```

### 查看所有管理员
```bash
# 运行工具
node scripts/wordpress-password-reset.js

# 选择选项 2
# 查看管理员列表
```

## 🆘 紧急情况

如果您无法访问数据库或工具无法工作：

1. **通过phpMyAdmin重置**
   - 登录phpMyAdmin
   - 找到wp_users表
   - 更新对应用户的user_pass字段

2. **使用WordPress内置功能**
   - 访问 `/wp-login.php?action=lostpassword`
   - 使用邮箱重置密码

3. **联系技术支持**
   - 联系主机提供商
   - 寻求专业WordPress支持

## 📞 技术支持

如果您遇到问题，请：

1. 检查错误日志
2. 确认配置正确
3. 查看故障排除部分
4. 联系技术支持

---

**⚠️ 重要提醒：** 此工具仅用于合法的密码恢复操作。请确保您有权限重置目标WordPress站点的密码。 