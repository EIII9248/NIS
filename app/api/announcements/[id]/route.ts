import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// 删除公告（仅管理员）
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // 验证用户身份
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: '未授权访问' }, { status: 401 });
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    const userId = decoded.userId;

    // 检查用户是否为管理员
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { role: true },
    });

    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: '权限不足，需要管理员权限' }, { status: 403 });
    }

    // 检查公告是否存在
    const announcement = await prisma.announcement.findUnique({
      where: { id: params.id },
    });

    if (!announcement) {
      return NextResponse.json({ error: '公告不存在' }, { status: 404 });
    }

    // 删除公告
    await prisma.announcement.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ message: '公告删除成功' });
  } catch (error) {
    console.error('删除公告失败:', error);
    return NextResponse.json({ error: '删除公告失败' }, { status: 500 });
  }
} 