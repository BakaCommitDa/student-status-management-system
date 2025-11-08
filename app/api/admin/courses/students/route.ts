import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// GET /api/admin/courses/students?courseName=..&courseType=..&courseCategory=..
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const courseName = searchParams.get('courseName') || '';
    const courseType = searchParams.get('courseType') || '';
    const courseCategory = searchParams.get('courseCategory') || '';

    if (!courseName || !courseType || !courseCategory) {
      return NextResponse.json({ error: '参数不完整' }, { status: 400 });
    }

    const records = await prisma.studentselectedcourse.findMany({
      where: { courseName, courseType, courseCategory },
      include: { studentpersonal: true },
    });

    const students = records.map(r => ({
      id: r.studentId,
      academicStatus: r.studentpersonal?.academicStatus ?? '',
    }));

    return NextResponse.json({ students });
  } catch (e) {
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}


