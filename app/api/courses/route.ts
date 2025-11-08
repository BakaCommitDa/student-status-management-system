import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// 获取所有选修课程
export async function GET(request: NextRequest) {
  try {
    const courses = await prisma.studentselectedcourse.findMany({
      include: {
        studentpersonal: true
      }
    });

    return NextResponse.json({ courses });
  } catch (error) {
    console.error('获取课程信息错误:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}

// 创建新选修课程
export async function POST(request: NextRequest) {
  try {
    const { studentId, courseName, courseType, courseCategory, credits } = await request.json();

    const course = await prisma.studentselectedcourse.create({
      data: {
        studentId,
        courseName,
        courseType,
        courseCategory,
        credits: parseInt(credits)
      },
      include: {
        studentpersonal: true
      }
    });

    return NextResponse.json({
      success: true,
      message: '课程信息创建成功',
      course
    });
  } catch (error) {
    console.error('创建课程信息错误:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}
