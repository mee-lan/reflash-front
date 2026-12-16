import { useEffect, useState, useMemo } from "react";
import { useSelector } from "react-redux";
import type { Class } from "../../types";
import { Link, useSearchParams } from "react-router-dom";
import { classAPI } from "../../services/api";
import type { RootState } from "../../store/store";

export default function TeacherDashboard() {
    const [classes, setClasses] = useState<Class[]>([])
    const [loading, setLoading] = useState(true)
    const user = useSelector((state: RootState) => state.auth.user)
    const [searchParams] = useSearchParams()
    const searchQuery = searchParams.get('search')?.toLowerCase() || ''

    useEffect(() => {
        const fetchClasses = async () => {
            try {
                setLoading(true)
                const data = await classAPI.getAllClasses()
                setClasses(data)
            } catch (error) {
                console.error("Error fetching classes:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchClasses()
    }, [])

    const filteredClasses = useMemo(() => {
        if (!searchQuery) return classes;
        return classes.filter(c =>
            c.name.toLowerCase().includes(searchQuery) ||
            c.subject.toLowerCase().includes(searchQuery) ||
            (c.description && c.description.toLowerCase().includes(searchQuery))
        );
    }, [classes, searchQuery]);

    if (loading) {
        return (
            <div className="min-h-screen bg-neutral-50 center">
                <div className="spinner"></div>
            </div>
        )
    }

    return (
        <div className="container-custom py-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="mb-2">
                        {user ? `${user.firstName}'s Classes` : 'My Classes'}
                    </h1>
                    <p className="text-neutral-600">
                        {user?.role === 'TEACHER'
                            ? `${user.email} • ${user.username}`
                            : 'Manage your classes and student progress'}
                    </p>
                </div>

                <p className="text-sm text-neutral-500">Courses are assigned by an administrator.</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="card">
                    <div className="card-body">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-neutral-600 mb-1">Total Classes</p>
                                <p className="text-3xl font-bold text-neutral-900">{classes.length}</p>
                            </div>
                            <div className="w-12 h-12 bg-primary-100 rounded-lg center">
                                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-body">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-neutral-600 mb-1">Total Students</p>
                                <p className="text-3xl font-bold text-neutral-900">
                                    {classes.reduce((sum, c) => sum + c.studentCount, 0)}
                                </p>
                            </div>
                            <div className="w-12 h-12 bg-blue-100 rounded-lg center">
                                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-body">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-neutral-600 mb-1">Total Decks</p>
                                <p className="text-3xl font-bold text-neutral-900">
                                    {classes.reduce((sum, c) => sum + c.deckCount, 0)}
                                </p>
                            </div>
                            <div className="w-12 h-12 bg-green-100 rounded-lg center">
                                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Classes Grid */}
            <div>
                <h2 className="mb-6">Your Classes</h2>

                {filteredClasses.length === 0 ? (
                    <div className="card">
                        <div className="card-body text-center py-12">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-neutral-100 rounded-full mb-4">
                                <svg className="w-8 h-8 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                                {searchQuery ? 'No classes match your search' : 'No classes yet'}
                            </h3>
                            <p className="text-neutral-600 mb-6">
                                {searchQuery ? 'Try adjusting your search terms' : 'An administrator can assign you to a course'}
                            </p>

                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredClasses.map(classData => (
                            <TeacherClassCard key={classData.id} classData={classData} />
                        ))}
                    </div>
                )}
            </div>

        </div>
    )
}

// Teacher's version of ClassCard (with edit/delete options)
function TeacherClassCard({ classData }: { classData: Class }) {
    const colorClasses = {
        blue: 'from-blue-500 to-blue-600',
        green: 'from-green-500 to-green-600',
        red: 'from-red-500 to-red-600',
        purple: 'from-purple-500 to-purple-600',
        orange: 'from-orange-500 to-orange-600',
    }

    const gradientClass = colorClasses[classData.color as keyof typeof colorClasses] || colorClasses.blue

    return (
        <Link to={`/teacher/class/${classData.id}`} className="block group">
            <div className="card hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className={`h-24 bg-gradient-to-br ${gradientClass} p-4 relative`}>
                    <h3 className="text-white font-bold text-xl mb-1">{classData.name}</h3>
                    <p className="text-white/90 text-sm">{classData.subject}</p>
                </div>

                <div className="card-body">
                    {classData.description && (
                        <p className="text-neutral-600 text-sm mb-4 truncate-2">{classData.description}</p>
                    )}

                    <div className="flex items-center justify-between text-sm mb-3">
                        <div className="flex items-center gap-4">
                            <span className="text-neutral-600">{classData.deckCount} {classData.deckCount === 1 ? 'deck' : 'decks'}</span>
                            <span className="text-neutral-600">{classData.studentCount} {classData.studentCount === 1 ? 'student' : 'students'}</span>
                        </div>
                    </div>

                    <div className="pt-3 border-t border-neutral-200">
                        <div className="flex items-center justify-between">
                            <span className="text-xs text-neutral-500">
                                Code: <span className="font-mono font-bold text-neutral-900">{classData.classCode}</span>
                            </span>
                            <svg className="w-5 h-5 text-neutral-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    )
}
