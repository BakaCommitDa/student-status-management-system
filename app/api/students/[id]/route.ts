import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

// 设置环境变量
process.env.DATABASE_URL = "mysql://root:3456789@localhost:3306/student-status-management-system";

const prisma = new PrismaClient();

// 获取特定学生信息
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    console.log('获取学生信息 - 学号:', id);
    
    const student = await prisma.studentpersonal.findUnique({
      where: { id },
      include: {
        studentaccount: true,
        studentselectedcourse: true
      }
    });

    console.log('查询结果:', student);

    if (!student) {
      console.log('学生不存在:', id);
      return NextResponse.json({ error: '学生不存在' }, { status: 404 });
    }

    return NextResponse.json({ student });
  } catch (error) {
    console.error('获取学生信息错误:', error);
    return NextResponse.json({ 
      error: '服务器错误', 
      details: error instanceof Error ? error.message : '未知错误'
    }, { status: 500 });
  }
}

// 更新学生信息
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    console.log('更新学生信息 - 学号:', id);
    
    const { academicStatus, gpa, intellectualScore, totalCredits, retakeStatus } = await request.json();
    console.log('接收到的数据:', { academicStatus, gpa, intellectualScore, totalCredits, retakeStatus });

    // 先检查学生是否存在
    const existingStudent = await prisma.studentpersonal.findUnique({
      where: { id }
    });

    if (!existingStudent) {
      console.log('学生不存在:', id);
      return NextResponse.json({ error: '学生不存在' }, { status: 404 });
    }

    const updatedStudent = await prisma.studentpersonal.update({
      where: { id },
      data: {
        academicStatus,
        gpa: gpa ? parseFloat(gpa) : 0,
        intellectualScore: intellectualScore ? parseFloat(intellectualScore) : 0,
        totalCredits: totalCredits ? parseInt(totalCredits) : 0,
        retakeStatus
      },
      include: {
        studentaccount: true,
        studentselectedcourse: true
      }
    });

    console.log('更新成功:', updatedStudent.id);
    return NextResponse.json({
      success: true,
      message: '学生信息更新成功',
      student: updatedStudent
    });
  } catch (error) {
    console.error('更新学生信息错误:', error);
    return NextResponse.json({ 
      error: '服务器错误', 
      details: error instanceof Error ? error.message : '未知错误'
    }, { status: 500 });
  }
}

// 删除学生信息
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    // 先删除关联的选修课程
    await prisma.studentselectedcourse.deleteMany({
      where: { studentId: id }
    });

    // 删除学生个人信息
    await prisma.studentpersonal.delete({
      where: { id }
    });

    // 删除学生账号
    await prisma.studentaccount.delete({
      where: { id }
    });

    return NextResponse.json({
      success: true,
      message: '学生信息删除成功'
    });
  } catch (error) {
    console.error('删除学生信息错误:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}
