import { PrismaClient } from '../src/generated/client'

const prisma = new PrismaClient()

async function main() {
  // 创建管理员账户
  const admin = await prisma.adminaccount.create({
    data: {
      id: 'admin',
      password: 'admin123', // 在实际应用中应该加密
      role: 'admin',
    },
  })

  // 创建学生账户
  const students = [
    {
      id: '2021001',
      password: 'student123',
      role: 'student',
    },
    {
      id: '2021002',
      password: 'student123',
      role: 'student',
    },
    {
      id: '2021003',
      password: 'student123',
      role: 'student',
    },
    {
      id: '2021004',
      password: 'student123',
      role: 'student',
    },
    {
      id: '2021005',
      password: 'student123',
      role: 'student',
    },
  ]

  for (const studentData of students) {
    await prisma.studentaccount.create({
      data: studentData,
    })
  }

  // 创建学生个人信息
  const studentPersonalData = [
    {
      id: '2021001',
      academicStatus: '在读',
      gpa: 3.5,
      intellectualScore: 85.0,
      totalCredits: 120,
      retakeStatus: '无重修',
    },
    {
      id: '2021002',
      academicStatus: '在读',
      gpa: 3.8,
      intellectualScore: 92.0,
      totalCredits: 120,
      retakeStatus: '无重修',
    },
    {
      id: '2021003',
      academicStatus: '在读',
      gpa: 3.2,
      intellectualScore: 78.0,
      totalCredits: 120,
      retakeStatus: '有重修',
    },
    {
      id: '2021004',
      academicStatus: '在读',
      gpa: 3.6,
      intellectualScore: 88.0,
      totalCredits: 120,
      retakeStatus: '无重修',
    },
    {
      id: '2021005',
      academicStatus: '在读',
      gpa: 3.4,
      intellectualScore: 82.0,
      totalCredits: 120,
      retakeStatus: '无重修',
    },
  ]

  for (const personalData of studentPersonalData) {
    await prisma.studentpersonal.create({
      data: personalData,
    })
  }

  // 创建学生选课记录
  const courseData = [
    {
      studentId: '2021001',
      courseName: '高等数学',
      courseType: '必修课',
      courseCategory: '数学',
      credits: 4,
    },
    {
      studentId: '2021001',
      courseName: '线性代数',
      courseType: '必修课',
      courseCategory: '数学',
      credits: 3,
    },
    {
      studentId: '2021002',
      courseName: '高等数学',
      courseType: '必修课',
      courseCategory: '数学',
      credits: 4,
    },
    {
      studentId: '2021002',
      courseName: '概率论与数理统计',
      courseType: '必修课',
      courseCategory: '数学',
      credits: 3,
    },
    {
      studentId: '2021003',
      courseName: '高等数学',
      courseType: '必修课',
      courseCategory: '数学',
      credits: 4,
    },
  ]

  for (const course of courseData) {
    await prisma.studentselectedcourse.create({
      data: course,
    })
  }

  console.log('数据库种子数据创建完成！')
  console.log(`创建了 ${students.length} 个学生账户`)
  console.log(`创建了 ${studentPersonalData.length} 个学生个人信息`)
  console.log(`创建了 ${courseData.length} 条选课记录`)
  console.log(`创建了 1 个管理员账户`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
