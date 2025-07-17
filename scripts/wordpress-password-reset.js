#!/usr/bin/env node

const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const readline = require('readline');

// 创建命令行交互界面
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 数据库配置 - 请根据您的WordPress数据库配置修改
const DB_CONFIG = {
  host: 'localhost',
  user: 'wordpress_user',     // 替换为您的数据库用户名
  password: 'wordpress_password', // 替换为您的数据库密码
  database: 'wordpress_db',   // 替换为您的WordPress数据库名
  port: 3306
};

// WordPress密码重置工具
class WordPressPasswordReset {
  constructor(config) {
    this.config = config;
    this.connection = null;
  }

  // 连接到数据库
  async connect() {
    try {
      this.connection = await mysql.createConnection(this.config);
      console.log('✅ 成功连接到WordPress数据库');
      return true;
    } catch (error) {
      console.error('❌ 数据库连接失败:', error.message);
      return false;
    }
  }

  // 断开数据库连接
  async disconnect() {
    if (this.connection) {
      await this.connection.end();
      console.log('🔌 数据库连接已断开');
    }
  }

  // 验证管理员用户
  async validateAdmin(username, email) {
    try {
      const [rows] = await this.connection.execute(
        `SELECT ID, user_login, user_email, user_status 
         FROM wp_users 
         WHERE user_login = ? AND user_email = ?`,
        [username, email]
      );

      if (rows.length === 0) {
        return { valid: false, message: '用户名或邮箱不正确' };
      }

      const user = rows[0];
      if (user.user_status !== 0) {
        return { valid: false, message: '用户账户已被禁用' };
      }

      // 检查用户是否有管理员权限
      const [capabilities] = await this.connection.execute(
        `SELECT meta_value 
         FROM wp_usermeta 
         WHERE user_id = ? AND meta_key = 'wp_capabilities'`,
        [user.ID]
      );

      if (capabilities.length === 0) {
        return { valid: false, message: '用户权限信息缺失' };
      }

      const userCapabilities = JSON.parse(capabilities[0].meta_value);
      if (!userCapabilities.administrator) {
        return { valid: false, message: '该用户不是管理员' };
      }

      return { valid: true, user };
    } catch (error) {
      console.error('验证用户失败:', error);
      return { valid: false, message: '验证过程中发生错误' };
    }
  }

  // 重置密码
  async resetPassword(userId, newPassword) {
    try {
      // 使用WordPress的密码哈希算法
      const hashedPassword = await this.hashPassword(newPassword);
      
      await this.connection.execute(
        `UPDATE wp_users 
         SET user_pass = ? 
         WHERE ID = ?`,
        [hashedPassword, userId]
      );

      console.log('✅ 密码已成功重置');
      return true;
    } catch (error) {
      console.error('❌ 密码重置失败:', error);
      return false;
    }
  }

  // WordPress密码哈希
  async hashPassword(password) {
    // WordPress使用PHP的password_hash函数，这里使用bcrypt模拟
    const salt = await bcrypt.genSalt(12);
    const hash = await bcrypt.hash(password, salt);
    return hash;
  }

  // 验证密码强度
  validatePasswordStrength(password) {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[@$!%*?&]/.test(password);

    const issues = [];
    if (password.length < minLength) issues.push(`密码至少需要${minLength}位`);
    if (!hasUpperCase) issues.push('需要包含大写字母');
    if (!hasLowerCase) issues.push('需要包含小写字母');
    if (!hasNumbers) issues.push('需要包含数字');
    if (!hasSpecialChar) issues.push('需要包含特殊字符');

    return {
      isValid: issues.length === 0,
      issues
    };
  }

  // 显示所有管理员用户
  async listAdmins() {
    try {
      const [rows] = await this.connection.execute(
        `SELECT u.ID, u.user_login, u.user_email, u.user_registered
         FROM wp_users u
         JOIN wp_usermeta um ON u.ID = um.user_id
         WHERE um.meta_key = 'wp_capabilities' 
         AND JSON_EXTRACT(um.meta_value, '$.administrator') = 1
         ORDER BY u.user_registered DESC`
      );

      if (rows.length === 0) {
        console.log('📋 没有找到管理员用户');
        return;
      }

      console.log('\n📋 管理员用户列表:');
      console.log('─'.repeat(80));
      console.log('ID\t用户名\t\t邮箱\t\t\t注册时间');
      console.log('─'.repeat(80));
      
      rows.forEach(user => {
        console.log(`${user.ID}\t${user.user_login.padEnd(12)}\t${user.user_email.padEnd(20)}\t${user.user_registered}`);
      });
      console.log('─'.repeat(80));
    } catch (error) {
      console.error('❌ 获取管理员列表失败:', error);
    }
  }
}

// 主程序
async function main() {
  console.log('🔐 WordPress 管理员密码重置工具');
  console.log('='.repeat(50));

  const resetTool = new WordPressPasswordReset(DB_CONFIG);

  // 连接数据库
  const connected = await resetTool.connect();
  if (!connected) {
    console.log('请检查数据库配置并重试');
    process.exit(1);
  }

  try {
    // 显示菜单
    console.log('\n请选择操作:');
    console.log('1. 重置管理员密码');
    console.log('2. 查看所有管理员用户');
    console.log('3. 退出');

    const choice = await askQuestion('\n请输入选择 (1-3): ');

    switch (choice) {
      case '1':
        await handlePasswordReset(resetTool);
        break;
      case '2':
        await resetTool.listAdmins();
        break;
      case '3':
        console.log('👋 再见!');
        break;
      default:
        console.log('❌ 无效选择');
    }
  } catch (error) {
    console.error('程序执行错误:', error);
  } finally {
    await resetTool.disconnect();
    rl.close();
  }
}

// 处理密码重置
async function handlePasswordReset(resetTool) {
  console.log('\n🔐 管理员密码重置');
  console.log('─'.repeat(30));

  // 获取用户输入
  const username = await askQuestion('请输入管理员用户名: ');
  const email = await askQuestion('请输入管理员邮箱: ');

  // 验证用户
  console.log('\n🔍 验证用户信息...');
  const validation = await resetTool.validateAdmin(username, email);

  if (!validation.valid) {
    console.log(`❌ ${validation.message}`);
    return;
  }

  console.log('✅ 用户验证成功');

  // 获取新密码
  let newPassword;
  let passwordValid = false;

  while (!passwordValid) {
    newPassword = await askQuestion('请输入新密码: ');
    const strengthCheck = resetTool.validatePasswordStrength(newPassword);

    if (strengthCheck.isValid) {
      passwordValid = true;
    } else {
      console.log('❌ 密码强度不够:');
      strengthCheck.issues.forEach(issue => console.log(`   - ${issue}`));
      console.log('请重新输入密码\n');
    }
  }

  // 确认密码
  const confirmPassword = await askQuestion('请确认新密码: ');
  if (newPassword !== confirmPassword) {
    console.log('❌ 两次输入的密码不一致');
    return;
  }

  // 执行密码重置
  console.log('\n🔄 正在重置密码...');
  const success = await resetTool.resetPassword(validation.user.ID, newPassword);

  if (success) {
    console.log('\n🎉 密码重置成功!');
    console.log(`用户名: ${username}`);
    console.log(`新密码: ${newPassword}`);
    console.log('\n请使用新密码登录: https://www.nis.ac.th/wp-login.php');
  }
}

// 辅助函数：询问用户输入
function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer.trim());
    });
  });
}

// 错误处理
process.on('unhandledRejection', (reason, promise) => {
  console.error('未处理的Promise拒绝:', reason);
  process.exit(1);
});

process.on('SIGINT', () => {
  console.log('\n👋 程序被中断');
  process.exit(0);
});

// 运行主程序
if (require.main === module) {
  main().catch(console.error);
}

module.exports = WordPressPasswordReset; 