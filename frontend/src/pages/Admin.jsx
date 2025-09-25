import { useState, useEffect } from 'react'
import { api } from '../contexts/APIContext'
import { 
  Users, 
  Briefcase, 
  TrendingUp, 
  Play,
  CheckCircle,
  Clock,
  User,
  Building,
  MapPin,
  Tag
} from 'lucide-react'

export default function Admin() {
  const [allocations, setAllocations] = useState([])
  const [students, setStudents] = useState([])
  const [internships, setInternships] = useState([])
  const [loading, setLoading] = useState(true)
  const [runningAllocation, setRunningAllocation] = useState(false)
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalInternships: 0,
    totalAllocations: 0,
    allocatedStudents: 0
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [allocationsRes, studentsRes, internshipsRes] = await Promise.all([
        api.get('/admin/allocations'),
        api.get('/students/me'), // This would need a proper admin endpoint
        api.get('/internships/')
      ])
      
      setAllocations(allocationsRes.data)
      setInternships(internshipsRes.data)
      
      // Calculate stats
      const totalStudents = 1 // This would be from a proper students list endpoint
      const totalInternships = internshipsRes.data.length
      const totalAllocations = allocationsRes.data.length
      const allocatedStudents = allocationsRes.data.filter(a => a.status === 'allocated').length
      
      setStats({
        totalStudents,
        totalInternships,
        totalAllocations,
        allocatedStudents
      })
    } catch (error) {
      console.error('Error fetching admin data:', error)
    } finally {
      setLoading(false)
    }
  }

  const runAllocation = async () => {
    setRunningAllocation(true)
    try {
      const response = await api.post('/admin/allocate')
      setAllocations(response.data)
      
      // Update stats
      const totalAllocations = response.data.length
      const allocatedStudents = response.data.filter(a => a.status === 'allocated').length
      
      setStats(prev => ({
        ...prev,
        totalAllocations,
        allocatedStudents
      }))
    } catch (error) {
      console.error('Error running allocation:', error)
    } finally {
      setRunningAllocation(false)
    }
  }

  const getStudentName = (studentId) => {
    // This would need proper student data
    return `Student ${studentId}`
  }

  const getInternshipDetails = (internshipId) => {
    return internships.find(i => i.id === internshipId) || { title: 'Unknown', company: 'Unknown' }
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
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage internship allocations and view system statistics.
          </p>
        </div>
        <button
          onClick={runAllocation}
          disabled={runningAllocation}
          className="btn btn-primary flex items-center"
        >
          {runningAllocation ? (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
          ) : (
            <Play className="h-4 w-4 mr-2" />
          )}
          {runningAllocation ? 'Running...' : 'Run Allocation'}
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Users className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total Students
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {stats.totalStudents}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Briefcase className="h-8 w-8 text-blue-600" />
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
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Allocations Made
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {stats.totalAllocations}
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
                  Students Allocated
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {stats.allocatedStudents}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Allocations Table */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Allocation Results</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Student
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Internship
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Company
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {allocations.map((allocation) => {
                const internship = getInternshipDetails(allocation.internship_id)
                return (
                  <tr key={allocation.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-8 w-8">
                          <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
                            <User className="h-4 w-4 text-primary-600" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {getStudentName(allocation.student_id)}
                          </div>
                          <div className="text-sm text-gray-500">
                            ID: {allocation.student_id}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {internship.title}
                      </div>
                      <div className="text-sm text-gray-500">
                        {internship.domain}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Building className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900">{internship.company}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        allocation.status === 'allocated'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {allocation.status === 'allocated' ? (
                          <>
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Allocated
                          </>
                        ) : (
                          <>
                            <Clock className="h-3 w-3 mr-1" />
                            Pending
                          </>
                        )}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {allocations.length === 0 && (
        <div className="text-center py-12">
          <TrendingUp className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No allocations yet</h3>
          <p className="mt-1 text-sm text-gray-500">
            Run the allocation algorithm to match students with internships.
          </p>
        </div>
      )}
    </div>
  )
}
