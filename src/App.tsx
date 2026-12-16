import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import AppErrorBoundary from './components/AppErrorBoundary'
import { lazy, Suspense } from 'react'
import Onboarding from './pages/Onboarding'
import { Provider } from 'react-redux'
import { store } from './store/store'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'
const Login = lazy(() => import("./pages/auth/Login"))
const Dashboard = lazy(() => import("./pages/student/Dashboard"))
const ClassView = lazy(() => import("./pages/student/ClassView"))
const Progress = lazy(() => import("./pages/student/Progress"))
const StudentProfile = lazy(() => import("./pages/student/StudentProfile"))
const DeckStudy = lazy(() => import("./pages/student/DeckStudy"))
const DeckBrowse = lazy(() => import("./pages/student/DeckBrowse"))
const BrowseSelection = lazy(() => import("./pages/student/BrowseSelection"))
const DeckExport = lazy(() => import("./pages/student/DeckExport"))
const TeacherDashboard = lazy(() => import("./pages/teacher/TeacherDashboard"))
const TeacherClassView = lazy(() => import("./pages/teacher/TeacherClassView"))
const TeacherDeckView = lazy(() => import("./pages/teacher/TeacherDeckView"))
const TeacherStudents = lazy(() => import("./pages/teacher/TeacherStudents"))
const TeacherInsights = lazy(() => import("./pages/teacher/TeacherInsights"))
const TeacherQuizGeneration = lazy(() => import("./pages/teacher/TeacherQuizGeneration"))
const TeacherQuizExport = lazy(() => import("./pages/teacher/TeacherQuizExport"))
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"))
const AdminCreateCoursePage = lazy(() => import("./pages/admin/AdminCreateCoursePage"))
const AdminEditCoursePage = lazy(() => import("./pages/admin/AdminEditCoursePage"))
const AdminCreateStudentPage = lazy(() => import("./pages/admin/AdminCreateStudentPage"))
const AdminCreateTeacherPage = lazy(() => import("./pages/admin/AdminCreateTeacherPage"))
const AdminStudentProfileView = lazy(() => import("./pages/admin/AdminStudentProfileView"))
const AdminTeacherProfileView = lazy(() => import("./pages/admin/AdminTeacherProfileView"))
const Help = lazy(() => import("./pages/Help"))



function App() {

  return (
    <Provider store={store}>
      <AppRoutes />
    </Provider>
  )
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <AppErrorBoundary>
      <Suspense fallback={<div role="status" className="min-h-screen center">Opening Reflash…</div>}>
      <Routes>
        <Route path="/" element={<Onboarding />}></Route>
        <Route path="/login" element={<Login key="standard" />}></Route>
        <Route path="/admin" element={<Login key="admin" />}></Route>
        <Route path="/register" element={<Navigate to="/login" replace />}></Route>
        <Route path="/dashboard" element={
          <ProtectedRoute allowedRoles={['STUDENT']}>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        } />

        <Route
          path="/teacher/dashboard"
          element={
            <ProtectedRoute allowedRoles={['TEACHER']}>
              <Layout>
                <TeacherDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/students"
          element={
            <ProtectedRoute allowedRoles={['TEACHER']}>
              <Layout>
                <TeacherStudents />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/insights"
          element={
            <ProtectedRoute allowedRoles={['TEACHER']}>
              <Layout>
                <TeacherInsights />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route path="/class/:classId" element={
          <ProtectedRoute allowedRoles={['STUDENT']}>
            <Layout>
              <ClassView />
            </Layout>
          </ProtectedRoute>
        } />

        <Route
          path="/teacher/class/:classId"
          element={
            <ProtectedRoute allowedRoles={['TEACHER']}>
              <Layout>
                <TeacherClassView />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route path="/study/:deckId" element={<ProtectedRoute allowedRoles={['STUDENT']}><DeckStudy /></ProtectedRoute>} />
        <Route path="/browse" element={
          <ProtectedRoute allowedRoles={['STUDENT']}>
            <Layout>
              <BrowseSelection />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/browse/:deckId" element={
          <ProtectedRoute allowedRoles={['STUDENT']}>
            <Layout>
              <DeckBrowse />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/export/:deckId" element={<ProtectedRoute allowedRoles={['STUDENT']}><DeckExport /></ProtectedRoute>} />

        <Route
          path="/teacher/deck/:deckId"
          element={
            <ProtectedRoute allowedRoles={['TEACHER']}>
              <Layout>
                <TeacherDeckView />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/quiz"
          element={
            <ProtectedRoute allowedRoles={['TEACHER']}>
              <Layout>
                <TeacherQuizGeneration />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/quiz/export"
          element={
            <ProtectedRoute allowedRoles={['TEACHER']}>
              <Layout>
                <TeacherQuizExport />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route path="/progress" element={
          <ProtectedRoute allowedRoles={['STUDENT']}>
            <Layout>
              <Progress />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute allowedRoles={['STUDENT', 'TEACHER', 'ADMINISTRATOR']}>
            <Layout>
              <StudentProfile />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/settings" element={
          <ProtectedRoute allowedRoles={['STUDENT', 'TEACHER', 'ADMINISTRATOR']}>
            <Layout>
              <StudentProfile />
            </Layout>
          </ProtectedRoute>
        } />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={['ADMINISTRATOR']}>
              <Layout>
                <AdminDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/courses/create"
          element={
            <ProtectedRoute allowedRoles={['ADMINISTRATOR']}>
              <Layout>
                <AdminCreateCoursePage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/courses/edit"
          element={
            <ProtectedRoute allowedRoles={['ADMINISTRATOR']}>
              <Layout>
                <AdminEditCoursePage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/students/create"
          element={
            <ProtectedRoute allowedRoles={['ADMINISTRATOR']}>
              <Layout>
                <AdminCreateStudentPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/teachers/create"
          element={
            <ProtectedRoute allowedRoles={['ADMINISTRATOR']}>
              <Layout>
                <AdminCreateTeacherPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/teachers/:teacherId"
          element={
            <ProtectedRoute allowedRoles={['ADMINISTRATOR']}>
              <Layout>
                <AdminTeacherProfileView />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/students/:studentId"
          element={
            <ProtectedRoute allowedRoles={['ADMINISTRATOR']}>
              <Layout>
                <AdminStudentProfileView />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route path="/help" element={
          <ProtectedRoute allowedRoles={['STUDENT', 'TEACHER', 'ADMINISTRATOR']}>
            <Layout>
              <Help />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
      </AppErrorBoundary>
    </BrowserRouter>
  )
}



export default App
