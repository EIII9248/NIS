const { PrismaClient } = require('@prisma/client');
const jwt = require('jsonwebtoken');

const prisma = new PrismaClient();

async function debugUser() {
  try {
    console.log('调试用户信息...');

    // 检查Siriusha用户的完整信息
    const siriusha = await prisma.user.findUnique({
      where: { email: 'siriusha19@gmail.com' },
      select: {
        id: true,
        email: true,
        username: true,
        name: true,
        role: true,
        userType: true,
        isEmailVerified: true,
        createdAt: true,
        updatedAt: true
      }
    });

    if (siriusha) {
      console.log('Siriusha完整用户信息:');
      console.log(JSON.stringify(siriusha, null, 2));
      
      // 生成一个测试token
      const testToken = jwt.sign(
        { 
          userId: siriusha.id, 
          email: siriusha.email,
          userType: siriusha.userType,
          role: siriusha.role 
        },
        'your-secret-key',
        { expiresIn: '7d' }
      );
      
      console.log('\n测试Token:');
      console.log(testToken);
      
      // 验证token
      const decoded = jwt.verify(testToken, 'your-secret-key');
      console.log('\n解码后的Token信息:');
      console.log(JSON.stringify(decoded, null, 2));
    }

    // 检查所有用户的基本信息
    const allUsers = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        userType: true
      },
      orderBy: { createdAt: 'desc' }
    });

    console.log('\n所有用户信息:');
    allUsers.forEach(user => {
      console.log(`- ${user.name} (${user.email}) - 角色: ${user.role}, 类型: ${user.userType}`);
    });

  } catch (error) {
    console.error('调试用户信息时出错:', error);
  } finally {
    await prisma.$disconnect();
  }
}

debugUser(); 