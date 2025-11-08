import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

// 设置环境变量
process.env.DATABASE_URL = "mysql://root:3456789@localhost:3306/student-status-management-system";

const prisma = new PrismaClient();

// 获取特定学生的选课记录
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    console.log('获取学生选课记录 - 学号:', id);
    
    const courses = await prisma.studentselectedcourse.findMany({
      where: { studentId: id },
      include: {
        studentpersonal: true
      }
    });

    console.log('查询结果:', courses);

    return NextResponse.json({ courses });
  } catch (error) {
    console.error('获取选课记录错误:', error);
    return NextResponse.json({ 
      error: '服务器错误', 
      details: error instanceof Error ? error.message : '未知错误'
    }, { status: 500 });
  }
}

// 为学生添加选课记录
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { courseName, courseType, courseCategory, credits } = await request.json();

    if (!courseName || !courseType || !courseCategory) {
      return NextResponse.json({ error: '参数不完整' }, { status: 400 });
    }

    // 检查学生是否存在
    const student = await prisma.studentpersonal.findUnique({
      where: { id }
    });

    if (!student) {
      return NextResponse.json({ error: '学生不存在' }, { status: 404 });
    }

    const course = await prisma.studentselectedcourse.create({
      data: {
        studentId: id,
        courseName,
        courseType,
        courseCategory,
        credits: Number.isFinite(parseInt(credits)) ? parseInt(credits) : 2
      },
      include: {
        studentpersonal: true
      }
    });

    return NextResponse.json({
      success: true,
      message: '选课记录添加成功',
      course
    });
  } catch (error) {
    console.error('添加选课记录错误:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}

// 退选（删除）学生的某门课程
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { courseName, courseType, courseCategory } = await request.json();

    if (!courseName || !courseType || !courseCategory) {
      return NextResponse.json({ error: '参数不完整' }, { status: 400 });
    }

    // 找到该学生的匹配课程记录
    const existing = await prisma.studentselectedcourse.findFirst({
      where: {
        studentId: id,
        courseName,
        courseType,
        courseCategory
      }
    });

    if (!existing) {
      return NextResponse.json({ error: '未找到该选课记录' }, { status: 404 });
    }

    await prisma.studentselectedcourse.delete({ where: { id: existing.id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('退选课程错误:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}
