const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function updateAdminLabels() {
  try {
    console.log('更新管理员标签，移除学校成员标签...');

    // 四个管理员的邮箱
    const adminEmails = [
      'siriusha19@gmail.com',
      'jt5768364@gmail.com',
      'EricXinPanda@gmail.com',
      'alenyyguo@gmail.com'
    ];

    console.log('需要更新的管理员:');
    adminEmails.forEach(email => {
      console.log(`- ${email}`);
    });

    // 更新每个管理员
    for (const email of adminEmails) {
      const user = await prisma.user.findUnique({
        where: { email: email }
      });

      if (user) {
        // 更新用户类型，移除学校成员标签
        const updatedUser = await prisma.user.update({
          where: { email: email },
          data: {
            userType: 'ADMIN' // 将用户类型改为ADMIN，这样就不会显示学校成员标签
          }
        });

        console.log(`✅ 已更新 ${updatedUser.name} (${email})`);
        console.log(`  - 角色: ${updatedUser.role}`);
        console.log(`  - 用户类型: ${updatedUser.userType}`);
      } else {
        console.log(`❌ 未找到用户: ${email}`);
      }
    }

    // 验证更新结果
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

    console.log(`\n🎉 更新完成！当前所有管理员用户 (${allAdmins.length}个):`);
    allAdmins.forEach(admin => {
      console.log(`✅ ${admin.name} (${admin.email})`);
      console.log(`  - 角色: ${admin.role}`);
      console.log(`  - 用户类型: ${admin.userType}`);
    });

  } catch (error) {
    console.error('更新管理员标签时出错:', error);
  } finally {
    await prisma.$disconnect();
  }
}

updateAdminLabels(); 