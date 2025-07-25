const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function createJTAdmin() {
  try {
    console.log('为JT创建管理员账户...');

    const email = 'jt5768364@gmail.com';
    const password = '1145141919810hajimi';
    const username = 'JT';
    const name = 'JT';

    // 检查用户是否已存在
    const existingUser = await prisma.user.findUnique({
      where: { email: email }
    });

    if (existingUser) {
      console.log(`用户 ${email} 已存在，更新为管理员权限...`);
      
      // 加密新密码
      const hashedPassword = await bcrypt.hash(password, 10);
      
      // 更新用户信息
      const updatedUser = await prisma.user.update({
        where: { email: email },
        data: {
          username: username,
          name: name,
          password: hashedPassword,
          role: 'ADMIN',
          userType: 'SCHOOL_MEMBER',
          isEmailVerified: true
        }
      });

      console.log(`✅ 成功更新JT的管理员账户:`);
      console.log(`- 姓名: ${updatedUser.name}`);
      console.log(`- 邮箱: ${updatedUser.email}`);
      console.log(`- 用户名: ${updatedUser.username}`);
      console.log(`- 角色: ${updatedUser.role}`);
      console.log(`- 用户类型: ${updatedUser.userType}`);
    } else {
      console.log(`创建新的JT管理员账户...`);
      
      // 加密密码
      const hashedPassword = await bcrypt.hash(password, 10);
      
      // 创建新用户
      const newUser = await prisma.user.create({
        data: {
          email: email,
          username: username,
          name: name,
          password: hashedPassword,
          role: 'ADMIN',
          userType: 'SCHOOL_MEMBER',
          isEmailVerified: true
        }
      });

      console.log(`✅ 成功创建JT的管理员账户:`);
      console.log(`- 姓名: ${newUser.name}`);
      console.log(`- 邮箱: ${newUser.email}`);
      console.log(`- 用户名: ${newUser.username}`);
      console.log(`- 角色: ${newUser.role}`);
      console.log(`- 用户类型: ${newUser.userType}`);
    }

    // 验证所有管理员用户
    const allAdmins = await prisma.user.findMany({
      where: { role: 'ADMIN' },
      select: {
        id: true,
        email: true,
        name: true,
        username: true,
        role: true,
        userType: true
      }
    });

    console.log(`\n🎉 当前所有管理员用户 (${allAdmins.length}个):`);
    allAdmins.forEach(admin => {
      console.log(`✅ ${admin.name} (${admin.email}) - 用户名: ${admin.username}`);
    });

  } catch (error) {
    console.error('创建JT管理员账户时出错:', error);
  } finally {
    await prisma.$disconnect();
  }
}

createJTAdmin(); 