const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function checkUserRole() {
  try {
    console.log('检查用户角色设置...');

    // 检查Siriusha用户
    const siriusha = await prisma.user.findUnique({
      where: { email: 'siriusha19@gmail.com' },
      select: {
        id: true,
        email: true,
        name: true,
        username: true,
        role: true,
        userType: true,
        isEmailVerified: true,
        createdAt: true
      }
    });

    if (siriusha) {
      console.log('Siriusha用户信息:');
      console.log(`- 姓名: ${siriusha.name}`);
      console.log(`- 邮箱: ${siriusha.email}`);
      console.log(`- 用户名: ${siriusha.username}`);
      console.log(`- 角色: ${siriusha.role}`);
      console.log(`- 用户类型: ${siriusha.userType}`);
      console.log(`- 邮箱验证: ${siriusha.isEmailVerified}`);
      console.log(`- 注册时间: ${siriusha.createdAt}`);
    } else {
      console.log('❌ 未找到Siriusha用户');
    }

    // 检查所有管理员用户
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

    console.log(`\n当前所有管理员用户 (${allAdmins.length}个):`);
    allAdmins.forEach(admin => {
      console.log(`- ${admin.name} (${admin.email}) - 角色: ${admin.role}`);
    });

  } catch (error) {
    console.error('检查用户角色时出错:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkUserRole(); 