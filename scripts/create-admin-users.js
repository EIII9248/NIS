const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function createAdminUsers() {
  try {
    // 管理员用户数据
    const adminUsers = [
      {
        email: 'admin1@cmis.com',
        username: 'admin1',
        password: 'admin123456',
        name: '管理员1',
        role: 'ADMIN',
        userType: 'SCHOOL_MEMBER',
        isEmailVerified: true
      },
      {
        email: 'admin2@cmis.com',
        username: 'admin2',
        password: 'admin123456',
        name: '管理员2',
        role: 'ADMIN',
        userType: 'SCHOOL_MEMBER',
        isEmailVerified: true
      },
      {
        email: 'admin3@cmis.com',
        username: 'admin3',
        password: 'admin123456',
        name: '管理员3',
        role: 'ADMIN',
        userType: 'SCHOOL_MEMBER',
        isEmailVerified: true
      },
      {
        email: 'admin4@cmis.com',
        username: 'admin4',
        password: 'admin123456',
        name: '管理员4',
        role: 'ADMIN',
        userType: 'SCHOOL_MEMBER',
        isEmailVerified: true
      }
    ];

    console.log('开始创建管理员用户...');

    for (const adminData of adminUsers) {
      // 检查用户是否已存在
      const existingUser = await prisma.user.findUnique({
        where: { email: adminData.email }
      });

      if (existingUser) {
        console.log(`用户 ${adminData.email} 已存在，跳过创建`);
        continue;
      }

      // 加密密码
      const hashedPassword = await bcrypt.hash(adminData.password, 10);

      // 创建用户
      const user = await prisma.user.create({
        data: {
          email: adminData.email,
          username: adminData.username,
          password: hashedPassword,
          name: adminData.name,
          role: adminData.role,
          userType: adminData.userType,
          isEmailVerified: adminData.isEmailVerified
        }
      });

      console.log(`✅ 成功创建管理员用户: ${user.name} (${user.email})`);
    }

    console.log('🎉 所有管理员用户创建完成！');
    console.log('\n管理员登录信息:');
    console.log('邮箱: admin1@cmis.com, admin2@cmis.com, admin3@cmis.com, admin4@cmis.com');
    console.log('密码: admin123456');

  } catch (error) {
    console.error('创建管理员用户时出错:', error);
  } finally {
    await prisma.$disconnect();
  }
}

createAdminUsers(); 