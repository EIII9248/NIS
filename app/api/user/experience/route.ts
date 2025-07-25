import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const { userId, amount, reason } = await request.json();

    if (!userId || !amount || !reason) {
      return NextResponse.json({ error: '缺少必要参数' }, { status: 400 });
    }

    // 更新用户经验值
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        experience: {
          increment: amount
        }
      },
      select: {
        id: true,
        experience: true,
        name: true,
        username: true
      }
    });

    return NextResponse.json({
      success: true,
      message: `获得 ${amount} 经验值！`,
      reason: reason,
      user: updatedUser
    });

  } catch (error) {
    console.error('经验获取失败:', error);
    return NextResponse.json({ error: '经验获取失败' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: '缺少用户ID' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        experience: true,
        name: true,
        username: true
      }
    });

    if (!user) {
      return NextResponse.json({ error: '用户不存在' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      user: user
    });

  } catch (error) {
    console.error('获取用户经验失败:', error);
    return NextResponse.json({ error: '获取用户经验失败' }, { status: 500 });
  }
} 