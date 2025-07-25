const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function createAllAdmins() {
  try {
    console.log('创建所有指定的管理员账户...');

    // 四个管理员的数据
    const adminUsers = [
      {
        email: 'siriusha19@gmail.com',
        username: 'siriusha19',
        password: 'Hh7355608',
        name: 'Siriusha',
        role: 'ADMIN',
        userType: 'ADMIN'
      },
      {
        email: 'jt5768364@gmail.com',
        username: 'JT',
        password: '1145141919810hajimi',
        name: 'JT',
        role: 'ADMIN',
        userType: 'ADMIN'
      },
      {
        email: 'EricXinPanda@gmail.com',
        username: 'Panda',
        password: 'Eric._.Panda',
        name: 'Eric Panda',
        role: 'ADMIN',
        userType: 'ADMIN'
      },
      {
        email: 'alenyyguo@gmail.com',
        username: 'alenyyguo',
        password: 'longliveccp',
        name: 'Alen Guo',
        role: 'ADMIN',
        userType: 'ADMIN'
      }
    ];

    for (const adminData of adminUsers) {
      // 检查用户是否已存在
      const existingUser = await prisma.user.findUnique({
        where: { email: adminData.email }
      });

      if (existingUser) {
        console.log(`用户 ${adminData.email} 已存在，更新信息...`);
        
        // 加密密码
        const hashedPassword = await bcrypt.hash(adminData.password, 10);
        
        // 更新用户信息
        const updatedUser = await prisma.user.update({
          where: { email: adminData.email },
          data: {
            username: adminData.username,
            name: adminData.name,
            password: hashedPassword,
            role: adminData.role,
            userType: adminData.userType,
            isEmailVerified: true
          }
        });

        console.log(`✅ 已更新 ${updatedUser.name} (${updatedUser.email})`);
      } else {
        console.log(`创建新的管理员账户: ${adminData.email}`);
        
        // 加密密码
        const hashedPassword = await bcrypt.hash(adminData.password, 10);
        
        // 创建新用户
        const newUser = await prisma.user.create({
          data: {
            email: adminData.email,
            username: adminData.username,
            name: adminData.name,
            password: hashedPassword,
            role: adminData.role,
            userType: adminData.userType,
            isEmailVerified: true
          }
        });

        console.log(`✅ 已创建 ${newUser.name} (${newUser.email})`);
      }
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
    console.error('创建管理员账户时出错:', error);
  } finally {
    await prisma.$disconnect();
  }
}

createAllAdmins(); 