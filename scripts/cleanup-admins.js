const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function cleanupAdmins() {
  try {
    console.log('开始清理管理员用户...');

    // 指定的4个管理员邮箱
    const allowedAdmins = [
      'alenyyguo@gmail.com',
      'EricXinPanda@gmail.com', 
      'jt5768364@gmail.com',
      'siriusha19@gmail.com'
    ];

    // 查找所有管理员用户
    const allAdmins = await prisma.user.findMany({
      where: {
        role: 'ADMIN'
      },
      select: {
        id: true,
        email: true,
        name: true,
        username: true
      }
    });

    console.log(`找到 ${allAdmins.length} 个管理员用户:`);
    allAdmins.forEach(admin => {
      console.log(`- ${admin.name} (${admin.email})`);
    });

    // 找出需要删除的管理员（不在允许列表中的）
    const adminsToDelete = allAdmins.filter(admin => 
      !allowedAdmins.includes(admin.email)
    );

    if (adminsToDelete.length === 0) {
      console.log('✅ 没有需要删除的管理员用户');
      return;
    }

    console.log(`\n需要删除 ${adminsToDelete.length} 个管理员用户:`);
    adminsToDelete.forEach(admin => {
      console.log(`- ${admin.name} (${admin.email})`);
    });

    // 删除不需要的管理员
    for (const admin of adminsToDelete) {
      await prisma.user.delete({
        where: { id: admin.id }
      });
      console.log(`🗑️ 已删除管理员: ${admin.name} (${admin.email})`);
    }

    // 验证剩余的管理员
    const remainingAdmins = await prisma.user.findMany({
      where: {
        role: 'ADMIN'
      },
      select: {
        id: true,
        email: true,
        name: true,
        username: true
      }
    });

    console.log(`\n🎉 清理完成！现在共有 ${remainingAdmins.length} 个管理员:`);
    remainingAdmins.forEach(admin => {
      console.log(`✅ ${admin.name} (${admin.email})`);
    });

  } catch (error) {
    console.error('清理管理员用户时出错:', error);
  } finally {
    await prisma.$disconnect();
  }
}

cleanupAdmins(); 