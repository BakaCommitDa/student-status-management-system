"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface Student {
  id: string;
  academicStatus: string;
  gpa: number;
  intellectualScore: number;
  totalCredits: number;
  retakeStatus: string;
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("students");
  const [courses, setCourses] = useState<any[]>([]);
  const [showAddCourse, setShowAddCourse] = useState(false);
  const [courseForm, setCourseForm] = useState({ courseName: '', courseType: '选修', courseCategory: '人文类', credits: '2' });
  const [viewCourse, setViewCourse] = useState<any | null>(null);
  const [courseStudents, setCourseStudents] = useState<{id:string; academicStatus:string}[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [formData, setFormData] = useState({
    studentId: "",
    password: "",
    academicStatus: "在读",
    gpa: "",
    intellectualScore: "",
    totalCredits: "",
    retakeStatus: "无"
  });
  const router = useRouter();

  // 获取学生数据
  const fetchStudents = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/students');
      const data = await response.json();
      console.log('获取到的学生数据:', data);
      if (data.students) {
        // 转换数据格式以匹配接口
        const formattedStudents = data.students.map((student: any) => ({
          id: student.id,
          academicStatus: student.academicStatus,
          gpa: student.gpa,
          intellectualScore: student.intellectualScore,
          totalCredits: student.totalCredits,
          retakeStatus: student.retakeStatus
        }));
        setStudents(formattedStudents);
      } else {
        console.error('没有获取到学生数据:', data);
      }
    } catch (error) {
      console.error('获取学生数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
    // 加载课程目录供管理
    (async () => {
      const res = await fetch('/api/course-catalog');
      const data = await res.json();
      setCourses(data.courses || []);
    })();
  }, []);

  const filteredStudents = students.filter(student =>
    student.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 添加学生
  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/students', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          studentId: formData.studentId,
          password: formData.password,
          academicStatus: formData.academicStatus,
          gpa: formData.gpa,
          intellectualScore: formData.intellectualScore,
          totalCredits: formData.totalCredits,
          retakeStatus: formData.retakeStatus
        }),
      });

      const data = await response.json();
      if (data.success) {
        alert('学生添加成功！');
        setShowAddModal(false);
        setFormData({
          studentId: "",
          password: "",
          academicStatus: "在读",
          gpa: "",
          intellectualScore: "",
          totalCredits: "",
          retakeStatus: "无"
        });
        fetchStudents();
      } else {
        alert(data.error || '添加失败');
      }
    } catch (error) {
      alert('网络错误，请重试');
    }
  };

  // 编辑学生
  const handleEditStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStudent) return;

    // 验证数据
    if (!formData.gpa || !formData.intellectualScore || !formData.totalCredits) {
      alert('请填写所有必填字段');
      return;
    }

    try {
      const response = await fetch(`/api/students/${editingStudent.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          academicStatus: formData.academicStatus,
          gpa: formData.gpa,
          intellectualScore: formData.intellectualScore,
          totalCredits: formData.totalCredits,
          retakeStatus: formData.retakeStatus
        }),
      });

      const data = await response.json();
      if (data.success) {
        alert('学生信息更新成功！');
        setShowEditModal(false);
        setEditingStudent(null);
        fetchStudents();
      } else {
        console.error('更新失败:', data);
        alert(data.error || '更新失败');
      }
    } catch (error) {
      console.error('网络错误:', error);
      alert('网络错误，请重试');
    }
  };

  // 删除学生
  const handleDeleteStudent = async (studentId: string) => {
    if (!confirm('确定要删除这个学生吗？此操作不可撤销。')) {
      return;
    }

    try {
      const response = await fetch(`/api/students/${studentId}`, {
        method: 'DELETE',
      });

      const data = await response.json();
      if (data.success) {
        alert('学生删除成功！');
        fetchStudents();
      } else {
        alert(data.error || '删除失败');
      }
    } catch (error) {
      alert('网络错误，请重试');
    }
  };

  // 打开编辑模态框
  const openEditModal = (student: Student) => {
    setEditingStudent(student);
    setFormData({
      studentId: student.id,
      password: "",
      academicStatus: student.academicStatus,
      gpa: student.gpa.toString(),
      intellectualScore: student.intellectualScore.toString(),
      totalCredits: student.totalCredits.toString(),
      retakeStatus: student.retakeStatus
    });
    setShowEditModal(true);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogout = () => {
    document.cookie = 'adminId=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 导航栏 */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">学籍管理系统 - 管理员</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">管理员</span>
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
                  onClick={() => setActiveTab("students")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "students"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  学生管理
                </button>
                <button
                  onClick={() => setActiveTab("courses")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "courses"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  课程管理
                </button>
                
              </nav>
            </div>

            {/* 标签页内容 */}
            <div className="p-6">
              {activeTab === "students" && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-900">学生信息管理</h2>
                    <button 
                      onClick={() => setShowAddModal(true)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                    >
                      添加学生
                    </button>
                  </div>

                  {/* 搜索栏 */}
                  <div className="flex space-x-4">
                    <input
                      type="text"
                      placeholder="搜索学号..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700">
                      搜索
                    </button>
                  </div>

                  {/* 学生列表 */}
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            学号
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            学业情况
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            学绩点
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            智育分数
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            学分数
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            补考情况
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            操作
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {filteredStudents.map((student) => (
                          <tr key={student.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {student.id}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                student.academicStatus === "在读" 
                                  ? "bg-green-100 text-green-800"
                                  : student.academicStatus === "休学"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-red-100 text-red-800"
                              }`}>
                                {student.academicStatus}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {student.gpa}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {student.intellectualScore}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {student.totalCredits}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {student.retakeStatus}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <div className="flex space-x-2">
                                <button 
                                  onClick={() => openEditModal(student)}
                                  className="text-blue-600 hover:text-blue-900"
                                >
                                  编辑
                                </button>
                                <button 
                                  onClick={() => handleDeleteStudent(student.id)}
                                  className="text-red-600 hover:text-red-900"
                                >
                                  删除
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === "courses" && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-900">课程管理</h2>
                    <button onClick={() => setShowAddCourse(true)} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">添加课程</button>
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
                          <th className="px-6 py-3" />
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {courses.map((c) => (
                          <tr key={c.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{c.courseName}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{c.courseType}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{c.courseCategory}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{c.credits}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                              <button
                                className="px-3 py-1 rounded-md border border-gray-300 hover:bg-gray-50"
                                onClick={async () => {
                                  setViewCourse(c);
                                  const params = new URLSearchParams({ courseName: c.courseName, courseType: c.courseType, courseCategory: c.courseCategory });
                                  const res = await fetch(`/api/admin/courses/students?${params.toString()}`);
                                  const data = await res.json();
                                  setCourseStudents(data.students || []);
                                }}
                              >
                                查看学生
                              </button>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                              <button
                                className="px-3 py-1 rounded-md border border-red-300 text-red-600 hover:bg-red-50"
                                onClick={async () => {
                                  if (!confirm(`确定删除课程「${c.courseName}」吗？`)) return;
                                  const res = await fetch(`/api/admin/courses?id=${encodeURIComponent(c.id)}`, { method: 'DELETE' });
                                  const data = await res.json();
                                  if (data.success) {
                                    const list = await fetch('/api/course-catalog');
                                    const j = await list.json();
                                    setCourses(j.courses || []);
                                  } else {
                                    alert(data.error || '删除失败');
                                  }
                                }}
                              >删除</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              
            </div>
          </div>
        </div>
      </div>

      {/* 添加学生模态框 */}
      {showAddModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-gray-100 rounded-lg p-6 w-full max-w-md mx-4 shadow-lg">
            <h3 className="text-lg font-medium text-gray-900 mb-4">添加学生</h3>
            <form onSubmit={handleAddStudent} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">学号 *</label>
                <input
                  type="text"
                  name="studentId"
                  value={formData.studentId}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">密码 *</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">学业情况</label>
                <select
                  name="academicStatus"
                  value={formData.academicStatus}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="在读">在读</option>
                  <option value="休学">休学</option>
                  <option value="毕业">毕业</option>
                  <option value="退学">退学</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">学绩点</label>
                <input
                  type="number"
                  step="0.01"
                  name="gpa"
                  value={formData.gpa}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">智育分数</label>
                <input
                  type="number"
                  name="intellectualScore"
                  value={formData.intellectualScore}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">学分数</label>
                <input
                  type="number"
                  name="totalCredits"
                  value={formData.totalCredits}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">补考情况</label>
                <input
                  type="text"
                  name="retakeStatus"
                  value={formData.retakeStatus}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
                >
                  添加
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600"
                >
                  取消
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 添加课程 */}
      {showAddCourse && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-gray-100 rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">添加选修课程</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">课程名称</label>
                <input className="w-full px-3 py-2 border border-gray-300 rounded-md" value={courseForm.courseName} onChange={(e)=>setCourseForm({...courseForm, courseName: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">课程类型</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md" value={courseForm.courseType} onChange={(e)=>setCourseForm({...courseForm, courseType: e.target.value})}>
                  <option value="选修">选修</option>
                  <option value="必修">必修</option>
                  <option value="辅修">辅修</option>
                  <option value="二专">二专</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">课程性质</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md" value={courseForm.courseCategory} onChange={(e)=>setCourseForm({...courseForm, courseCategory: e.target.value})}>
                  <option value="人文类">人文类</option>
                  <option value="理工类">理工类</option>
                  <option value="科技类">科技类</option>
                  <option value="艺术类">艺术类</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">学分</label>
                <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-md" value={courseForm.credits} onChange={(e)=>setCourseForm({...courseForm, credits: e.target.value})} />
              </div>
              <div className="flex space-x-4">
                <button
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
                  onClick={async ()=>{
                    const res = await fetch('/api/admin/courses', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(courseForm)});
                    const data = await res.json();
                    if (data.success){
                      setShowAddCourse(false);
                      setCourseForm({ courseName:'', courseType:'选修', courseCategory:'人文类', credits:'2' });
                      const list = await fetch('/api/course-catalog');
                      const j = await list.json();
                      setCourses(j.courses || []);
                    } else {
                      alert(data.error || '添加失败');
                    }
                  }}
                >保存</button>
                <button className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600" onClick={()=>setShowAddCourse(false)}>取消</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 查看课程学生 */}
      {viewCourse && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-gray-100 rounded-lg p-6 w-full max-w-lg mx-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">{viewCourse.courseName} - 已选学生</h3>
            <div className="max-h-80 overflow-y-auto border rounded">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">学号</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">学业情况</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {courseStudents.map(s=> (
                    <tr key={s.id}>
                      <td className="px-6 py-2 text-sm">{s.id}</td>
                      <td className="px-6 py-2 text-sm">{s.academicStatus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-right">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md" onClick={()=>setViewCourse(null)}>关闭</button>
            </div>
          </div>
        </div>
      )}

      {/* 编辑学生模态框 */}
      {showEditModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-gray-100 rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">编辑学生信息</h3>
            <form onSubmit={handleEditStudent} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">学号</label>
                <input
                  type="text"
                  value={formData.studentId}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">学业情况</label>
                <select
                  name="academicStatus"
                  value={formData.academicStatus}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="在读">在读</option>
                  <option value="休学">休学</option>
                  <option value="毕业">毕业</option>
                  <option value="退学">退学</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">学绩点</label>
                <input
                  type="number"
                  step="0.01"
                  name="gpa"
                  value={formData.gpa}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">智育分数</label>
                <input
                  type="number"
                  name="intellectualScore"
                  value={formData.intellectualScore}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">学分数</label>
                <input
                  type="number"
                  name="totalCredits"
                  value={formData.totalCredits}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">补考情况</label>
                <input
                  type="text"
                  name="retakeStatus"
                  value={formData.retakeStatus}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
                >
                  更新
                </button>
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600"
                >
                  取消
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
