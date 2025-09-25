import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { api } from '../contexts/APIContext'
import { 
  User, 
  Mail, 
  Award, 
  Heart, 
  Briefcase, 
  TrendingUp,
  CheckCircle,
  Clock
} from 'lucide-react'

export default function Dashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    totalInternships: 0,
    appliedInternships: 0,
    allocatedInternships: 0
  })
  const [recentInternships, setRecentInternships] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [internshipsRes, allocationsRes] = await Promise.all([
        api.get('/internships/'),
        api.get('/admin/allocations')
      ])
      
      const internships = internshipsRes.data
      const allocations = allocationsRes.data
      
      const userAllocations = allocations.filter(allocation => 
        allocation.student_id === user.id
      )
      
      setStats({
        totalInternships: internships.length,
        appliedInternships: userAllocations.length,
        allocatedInternships: userAllocations.filter(a => a.status === 'allocated').length
      })
      
      setRecentInternships(internships.slice(0, 3))
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
        <p className="mt-1 text-sm text-gray-500">
          Here's what's happening with your internship applications.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Briefcase className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total Internships
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {stats.totalInternships}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Applications
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {stats.appliedInternships}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Allocated
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {stats.allocatedInternships}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Summary */}
        <div className="card p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Profile Summary</h3>
          <div className="space-y-4">
            <div className="flex items-center">
              <User className="h-5 w-5 text-gray-400 mr-3" />
              <span className="text-sm text-gray-600">{user?.name}</span>
            </div>
            <div className="flex items-center">
              <Mail className="h-5 w-5 text-gray-400 mr-3" />
              <span className="text-sm text-gray-600">{user?.email}</span>
            </div>
            <div className="flex items-start">
              <Award className="h-5 w-5 text-gray-400 mr-3 mt-0.5" />
              <div>
                <span className="text-sm text-gray-600">Skills:</span>
                <div className="mt-1 flex flex-wrap gap-1">
                  {user?.skills?.map((skill, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-primary-100 text-primary-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-start">
              <Heart className="h-5 w-5 text-gray-400 mr-3 mt-0.5" />
              <div>
                <span className="text-sm text-gray-600">Preferences:</span>
                <div className="mt-1 flex flex-wrap gap-1">
                  {user?.preferences?.map((preference, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800"
                    >
                      {preference}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Internships */}
        <div className="card p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Internships</h3>
          <div className="space-y-4">
            {recentInternships.length > 0 ? (
              recentInternships.map((internship) => (
                <div key={internship.id} className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900">{internship.title}</h4>
                  <p className="text-sm text-gray-600">{internship.company}</p>
                  <p className="text-sm text-gray-500">{internship.domain}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500">No internships available yet.</p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <a
            href="/internships"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Briefcase className="h-6 w-6 text-primary-600 mr-3" />
            <div>
              <h4 className="font-medium text-gray-900">Browse Internships</h4>
              <p className="text-sm text-gray-500">View available opportunities</p>
            </div>
          </a>
          
          <a
            href="/profile"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <User className="h-6 w-6 text-primary-600 mr-3" />
            <div>
              <h4 className="font-medium text-gray-900">Update Profile</h4>
              <p className="text-sm text-gray-500">Manage your skills and preferences</p>
            </div>
          </a>
          
          <a
            href="/admin"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <TrendingUp className="h-6 w-6 text-primary-600 mr-3" />
            <div>
              <h4 className="font-medium text-gray-900">View Allocations</h4>
              <p className="text-sm text-gray-500">Check allocation results</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  )
}
