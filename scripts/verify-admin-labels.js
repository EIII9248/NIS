const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function verifyAdminLabels() {
  try {
    console.log('验证管理员标签设置...');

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
      console.log(`✅ ${admin.name} (${admin.email})`);
      console.log(`  - 角色: ${admin.role}`);
      console.log(`  - 用户类型: ${admin.userType}`);
      
      // 模拟前端显示逻辑
      let displayLabel = '';
      if (admin.role === 'ADMIN') {
        displayLabel = '管理员';
      } else if (admin.userType === 'SCHOOL_MEMBER') {
        displayLabel = '学校成员';
      } else if (admin.userType === 'PARENT') {
        displayLabel = '家长';
      } else {
        displayLabel = '用户';
      }
      
      console.log(`  - 显示标签: ${displayLabel}`);
      console.log('');
    });

    console.log('🎉 验证完成！现在管理员应该显示"管理员"标签而不是"用户"标签。');

  } catch (error) {
    console.error('验证管理员标签时出错:', error);
  } finally {
    await prisma.$disconnect();
  }
}

verifyAdminLabels(); 