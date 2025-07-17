// WordPress 数据库配置
// 请根据您的实际WordPress数据库配置修改以下信息

module.exports = {
  // 数据库连接配置
  database: {
    host: 'localhost',           // 数据库主机地址
    port: 3306,                  // 数据库端口
    user: 'wordpress_user',      // 数据库用户名
    password: 'wordpress_password', // 数据库密码
    database: 'wordpress_db',    // WordPress数据库名
    charset: 'utf8mb4',          // 字符集
    timezone: '+00:00'           // 时区
  },

  // WordPress 表前缀 (通常是 wp_)
  tablePrefix: 'wp_',

  // 安全配置
  security: {
    // 密码最小长度
    minPasswordLength: 8,
    // 密码复杂度要求
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSpecialChars: true,
    // 恢复代码长度
    recoveryCodeLength: 6,
    // 恢复代码有效期 (分钟)
    recoveryCodeExpiry: 30
  },

  // 日志配置
  logging: {
    enabled: true,
    level: 'info', // debug, info, warn, error
    file: './logs/password-reset.log'
  },

  // 网站配置
  website: {
    url: 'https://www.nis.ac.th',
    loginUrl: 'https://www.nis.ac.th/wp-login.php',
    adminUrl: 'https://www.nis.ac.th/wp-admin/'
  }
};

// 使用示例:
// const config = require('./config');
// const dbConfig = config.database; 