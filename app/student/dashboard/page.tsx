"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface StudentData {
  id: string;
  academicStatus: string;
  gpa: number;
  intellectualScore: number;
  totalCredits: number;
  retakeStatus: string;
}

interface Course {
  id: number;
  courseName: string;
  courseType: string;
  courseCategory: string;
  credits: number;
}

interface CatalogCourse {
  id: string;
  courseName: string;
  courseType: string;
  courseCategory: string;
  credits: number;
}

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState("personal");
  const [studentData, setStudentData] = useState<StudentData | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [catalog, setCatalog] = useState<CatalogCourse[]>([]);
  const [filters, setFilters] = useState({
    courseName: "",
    courseType: "",
    courseCategory: "",
  });
  const router = useRouter();

  // 从cookies获取学生ID的辅助函数
  const getCookie = (name: string) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(';').shift();
    return null;
  };

  // 刷新学生数据和课程目录
  const refreshData = async () => {
    const studentId = getCookie('studentId') || '2021001';
    
    // 先获取课程目录
    const catalogRes = await fetch('/api/course-catalog', { cache: 'no-store' });
    const catalogData = await catalogRes.json();
    const catalogCourses = catalogData.courses || [];
    setCatalog(catalogCourses);

    // 再获取学生数据
    try {
      const response = await fetch(`/api/students/${studentId}`, { cache: 'no-store' });
      const data = await response.json();
      
      if (data.student) {
        setStudentData({
          id: data.student.id,
          academicStatus: data.student.academicStatus,
          gpa: data.student.gpa,
          intellectualScore: data.student.intellectualScore,
          totalCredits: data.student.totalCredits,
          retakeStatus: data.student.retakeStatus
        });
        
        // 过滤已删除的课程：只保留课程目录中存在的课程
        const selectedCourses = (data.student.studentselectedcourse || []).filter((sc: Course) => {
          return catalogCourses.some((cc: CatalogCourse) => 
            cc.courseName === sc.courseName && 
            cc.courseType === sc.courseType && 
            cc.courseCategory === sc.courseCategory
          );
        });
        setCourses(selectedCourses);
      }
    } catch (error) {
      console.error('获取学生数据失败:', error);
      // 使用默认数据作为后备
      setStudentData({
        id: "2021001",
        academicStatus: "在读",
        gpa: 3.8,
        intellectualScore: 85,
        totalCredits: 120,
        retakeStatus: "无"
      });
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  const handleLogout = () => {
    document.cookie = 'studentId=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  if (!studentData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">无法加载学生数据</p>
          <button 
            onClick={() => router.push('/')}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            返回登录
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 导航栏 */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">学籍管理系统</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">学号: {studentData.id}</span>
              <button 
                onClick={handleLogout}
                className="text-sm text-blue-600 hover:text-blue-800"
              >
                退出登录
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white rounded-lg shadow">
            {/* 标签页导航 */}
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-8 px-6">
                <button
                  onClick={() => setActiveTab("personal")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "personal"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  个人信息
                </button>
                <button
                  onClick={() => setActiveTab("courses")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "courses"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  选修课程
                </button>
                <button
                  onClick={() => setActiveTab("elective")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "elective"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  去选课
                </button>
              </nav>
            </div>

            {/* 标签页内容 */}
            <div className="p-6">
              {activeTab === "personal" && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900">学籍信息</h2>
                  
                  <div className="grid grid-cols-1 gap-6">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">基本信息</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">学号:</span>
                          <span className="font-medium">{studentData.id}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">学业情况:</span>
                          <span className="font-medium">{studentData.academicStatus}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">学绩点:</span>
                          <span className="font-medium">{studentData.gpa}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">智育分数:</span>
                          <span className="font-medium">{studentData.intellectualScore}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">取得学分数:</span>
                          <span className="font-medium">{studentData.totalCredits}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">补考重读情况:</span>
                          <span className="font-medium">{studentData.retakeStatus}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "courses" && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900">选修课程记录</h2>
                  
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            课程名称
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            课程类型
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            课程性质
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            学分
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {courses.length === 0 ? (
                          <tr>
                            <td colSpan={4} className="px-6 py-4 text-center text-sm text-gray-500">
                              暂无选课记录
                            </td>
                          </tr>
                        ) : (
                          courses.map((course) => (
                            <tr key={course.id}>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                {course.courseName}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {course.courseType}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {course.courseCategory}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {course.credits}
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">学分统计</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">
                          {courses.reduce((sum, course) => sum + course.credits, 0)}
                        </div>
                        <div className="text-sm text-gray-600">总学分</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">
                          {courses.filter(c => c.courseType === "选修").reduce((sum, course) => sum + course.credits, 0)}
                        </div>
                        <div className="text-sm text-gray-600">选修学分</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">
                          {courses.filter(c => c.courseType === "辅修").reduce((sum, course) => sum + course.credits, 0)}
                        </div>
                        <div className="text-sm text-gray-600">辅修</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          {courses.filter(c => c.courseType === "二专").reduce((sum, course) => sum + course.credits, 0)}
                        </div>
                        <div className="text-sm text-gray-600">二专</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "elective" && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900">选择选修课程</h2>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">课程名</label>
                      <select
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        value={filters.courseName}
                        onChange={(e) => setFilters({ ...filters, courseName: e.target.value })}
                      >
                        <option value="">全部</option>
                        {[...new Set(catalog.map(c => c.courseName))].map(name => (
                          <option key={name} value={name}>{name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">课程类型</label>
                      <select
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        value={filters.courseType}
                        onChange={(e) => setFilters({ ...filters, courseType: e.target.value })}
                      >
                        <option value="">全部</option>
                        {[...new Set(catalog.map(c => c.courseType))].map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">课程性质</label>
                      <select
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        value={filters.courseCategory}
                        onChange={(e) => setFilters({ ...filters, courseCategory: e.target.value })}
                      >
                        <option value="">全部</option>
                        {[...new Set(catalog.map(c => c.courseCategory))].map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex items-end">
                      <div className="text-gray-700">
                        已选 {courses.length} / 3 门
                      </div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">课程名称</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">课程类型</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">课程性质</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">学分</th>
                          <th className="px-6 py-3" />
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {catalog
                          .filter(c => !filters.courseName || c.courseName === filters.courseName)
                          .filter(c => !filters.courseType || c.courseType === filters.courseType)
                          .filter(c => !filters.courseCategory || c.courseCategory === filters.courseCategory)
                          .map((c) => {
                            const selected = courses.some(sc => sc.courseName === c.courseName && sc.courseType === c.courseType && sc.courseCategory === c.courseCategory);
                            const canSelect = courses.length < 3 || selected;
                            return (
                              <tr key={c.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{c.courseName}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{c.courseType}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{c.courseCategory}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{c.credits}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                                  <button
                                    disabled={!canSelect}
                                    onClick={async () => {
                                      const studentId = getCookie('studentId') || '2021001';
                                      if (!selected) {
                                        if (courses.length >= 3) return;
                                        const res = await fetch(`/api/students/${studentId}/courses`, {
                                          method: 'POST',
                                          headers: { 'Content-Type': 'application/json' },
                                          body: JSON.stringify({ courseName: c.courseName, courseType: c.courseType, courseCategory: c.courseCategory, credits: c.credits })
                                        });
                                        const data = await res.json();
                                        if (data.success && data.course) {
                                          // 选课后刷新数据，确保同步
                                          await refreshData();
                                        }
                                      } else {
                                        const res = await fetch(`/api/students/${studentId}/courses`, {
                                          method: 'DELETE',
                                          headers: { 'Content-Type': 'application/json' },
                                          body: JSON.stringify({ courseName: c.courseName, courseType: c.courseType, courseCategory: c.courseCategory })
                                        });
                                        const data = await res.json();
                                        if (data.success) {
                                          // 退课后刷新数据，确保同步
                                          await refreshData();
                                        }
                                      }
                                    }}
                                    className={`px-3 py-1 rounded-md ${selected ? 'border border-red-300 text-red-600 hover:bg-red-50' : canSelect ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                                  >
                                    {selected ? '退选' : '选课'}
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
