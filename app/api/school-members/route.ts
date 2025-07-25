import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';

export async function GET(request: NextRequest) {
  try {
    // 获取所有用户
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        username: true,
        userType: true,
        role: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    // 按学校域名分组用户
    const schoolGroups: { [key: string]: any[] } = {};
    
    users.forEach(user => {
      const emailDomain = user.email.split('@')[1];
      if (emailDomain) {
        if (!schoolGroups[emailDomain]) {
          schoolGroups[emailDomain] = [];
        }
        schoolGroups[emailDomain].push(user);
      }
    });

    // 转换为API响应格式
    const schools = Object.keys(schoolGroups).map(domain => ({
      name: domain,
      members: schoolGroups[domain],
      totalMembers: schoolGroups[domain].length,
    }));

    // 如果没有学校数据，创建示例数据
    if (schools.length === 0) {
      const sampleSchools = [
        {
          name: 'nis.ac.th',
          members: [
            {
              id: 'sample-1',
              name: '张三',
              email: 'zhang.san@nis.ac.th',
              username: 'zhangsan',
              userType: 'SCHOOL_MEMBER',
              createdAt: new Date('2024-01-15').toISOString(),
            },
            {
              id: 'sample-2',
              name: '李四',
              email: 'li.si@nis.ac.th',
              username: 'lisi',
              userType: 'PARENT',
              createdAt: new Date('2024-02-20').toISOString(),
            },
          ],
          totalMembers: 2,
        },
        {
          name: 'cmis.ac.th',
          members: [
            {
              id: 'sample-3',
              name: '王五',
              email: 'wang.wu@cmis.ac.th',
              username: 'wangwu',
              userType: 'SCHOOL_MEMBER',
              createdAt: new Date('2024-01-10').toISOString(),
            },
          ],
          totalMembers: 1,
        },
        {
          name: 'ptis.ac.th',
          members: [
            {
              id: 'sample-4',
              name: '赵六',
              email: 'zhao.liu@ptis.ac.th',
              username: 'zhaoliu',
              userType: 'SCHOOL_MEMBER',
              createdAt: new Date('2024-03-01').toISOString(),
            },
            {
              id: 'sample-5',
              name: '钱七',
              email: 'qian.qi@ptis.ac.th',
              username: 'qianqi',
              userType: 'PARENT',
              createdAt: new Date('2024-03-05').toISOString(),
            },
          ],
          totalMembers: 2,
        },
        {
          name: 'lannaist.ac.th',
          members: [
            {
              id: 'sample-6',
              name: '孙八',
              email: 'sun.ba@lannaist.ac.th',
              username: 'sunba',
              userType: 'SCHOOL_MEMBER',
              createdAt: new Date('2024-02-15').toISOString(),
            },
          ],
          totalMembers: 1,
        },
      ];
      
      return NextResponse.json({ schools: sampleSchools });
    }

    return NextResponse.json({ schools });
  } catch (error) {
    console.error('获取学校成员失败:', error);
    return NextResponse.json({ error: '获取学校成员失败' }, { status: 500 });
  }
} 