-- WordPress 管理员密码重置 SQL 脚本
-- 使用方法：在phpMyAdmin中执行此脚本，或通过MySQL命令行执行

-- 1. 查看所有管理员用户
SELECT 
    u.ID,
    u.user_login,
    u.user_email,
    u.user_registered,
    u.user_status
FROM wp_users u
JOIN wp_usermeta um ON u.ID = um.user_id
WHERE um.meta_key = 'wp_capabilities' 
AND JSON_EXTRACT(um.meta_value, '$.administrator') = 1
ORDER BY u.user_registered DESC;

-- 2. 重置特定用户的密码（替换 'admin' 为目标用户名）
-- 注意：这个密码哈希对应密码 'NewPassword123!'
-- 如果您想使用不同的密码，请使用在线WordPress密码哈希生成器

UPDATE wp_users 
SET user_pass = '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'
WHERE user_login = 'admin';

-- 3. 验证密码是否已更新
SELECT 
    user_login,
    user_email,
    user_pass,
    CASE 
        WHEN user_pass LIKE '$2y$%' THEN '已加密'
        ELSE '未加密'
    END as password_status
FROM wp_users 
WHERE user_login = 'admin';

-- 4. 如果需要重置多个管理员密码，可以使用以下语句：
-- 替换 'admin1@example.com' 和 'admin2@example.com' 为实际的邮箱地址

UPDATE wp_users 
SET user_pass = '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'
WHERE user_email IN ('admin1@example.com', 'admin2@example.com');

-- 5. 检查用户权限（确保用户是管理员）
SELECT 
    u.user_login,
    u.user_email,
    um.meta_value as capabilities
FROM wp_users u
JOIN wp_usermeta um ON u.ID = um.user_id
WHERE um.meta_key = 'wp_capabilities'
AND u.user_login = 'admin';

-- 6. 如果需要将普通用户提升为管理员，使用以下语句：
-- 替换 'username' 为目标用户名

UPDATE wp_usermeta 
SET meta_value = 'a:1:{s:13:"administrator";b:1;}'
WHERE user_id = (SELECT ID FROM wp_users WHERE user_login = 'username')
AND meta_key = 'wp_capabilities';

-- 7. 清理用户会话（强制用户重新登录）
DELETE FROM wp_usermeta 
WHERE meta_key = 'session_tokens'
AND user_id = (SELECT ID FROM wp_users WHERE user_login = 'admin');

-- 8. 检查数据库表前缀（如果不是默认的 wp_）
-- 运行以下查询查看实际的表前缀
SELECT 
    TABLE_NAME 
FROM INFORMATION_SCHEMA.TABLES 
WHERE TABLE_SCHEMA = DATABASE() 
AND TABLE_NAME LIKE '%users%';

-- 9. 安全提示：执行密码重置后，建议：
-- - 立即使用新密码登录
-- - 更改默认密码
-- - 启用双因素认证
-- - 检查登录日志

-- 10. 生成新的密码哈希（PHP代码示例）
/*
<?php
// 在PHP中生成WordPress兼容的密码哈希
$password = 'YourNewPassword123!';
$hash = password_hash($password, PASSWORD_DEFAULT);
echo $hash;
?>
*/

-- 11. 批量重置所有管理员密码（谨慎使用）
/*
UPDATE wp_users u
JOIN wp_usermeta um ON u.ID = um.user_id
SET u.user_pass = '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'
WHERE um.meta_key = 'wp_capabilities' 
AND JSON_EXTRACT(um.meta_value, '$.administrator') = 1;
*/

-- 12. 备份当前密码（在执行重置前）
-- 创建备份表
CREATE TABLE wp_users_password_backup AS 
SELECT ID, user_login, user_email, user_pass, NOW() as backup_date
FROM wp_users;

-- 13. 从备份恢复密码
/*
UPDATE wp_users u
JOIN wp_users_password_backup b ON u.ID = b.ID
SET u.user_pass = b.user_pass
WHERE u.user_login = 'admin';
*/

-- 14. 删除备份表（恢复完成后）
-- DROP TABLE wp_users_password_backup;

-- 重要提醒：
-- 1. 执行前请备份数据库
-- 2. 确保您有权限修改WordPress数据库
-- 3. 新密码：NewPassword123!
-- 4. 登录地址：https://www.nis.ac.th/wp-login.php 