import { useState, useEffect } from 'react'
import { api } from '../contexts/APIContext'
import { 
  MapPin, 
  Building, 
  Tag, 
  Plus,
  Search,
  Filter,
  CheckCircle,
  Clock
} from 'lucide-react'

export default function Internships() {
  const [internships, setInternships] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterDomain, setFilterDomain] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [newInternship, setNewInternship] = useState({
    title: '',
    domain: '',
    company: '',
    location: '',
    eligibility: []
  })
  const [newEligibility, setNewEligibility] = useState('')

  useEffect(() => {
    fetchInternships()
  }, [])

  const fetchInternships = async () => {
    try {
      const response = await api.get('/internships/')
      setInternships(response.data)
    } catch (error) {
      console.error('Error fetching internships:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddInternship = async (e) => {
    e.preventDefault()
    try {
      await api.post('/internships/', newInternship)
      setNewInternship({
        title: '',
        domain: '',
        company: '',
        location: '',
        eligibility: []
      })
      setShowAddForm(false)
      fetchInternships()
    } catch (error) {
      console.error('Error adding internship:', error)
    }
  }

  const addEligibility = () => {
    if (newEligibility.trim() && !newInternship.eligibility.includes(newEligibility.trim())) {
      setNewInternship({
        ...newInternship,
        eligibility: [...newInternship.eligibility, newEligibility.trim()]
      })
      setNewEligibility('')
    }
  }

  const removeEligibility = (item) => {
    setNewInternship({
      ...newInternship,
      eligibility: newInternship.eligibility.filter(e => e !== item)
    })
  }

  const filteredInternships = internships.filter(internship => {
    const matchesSearch = internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         internship.company.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDomain = !filterDomain || internship.domain === filterDomain
    return matchesSearch && matchesDomain
  })

  const domains = [...new Set(internships.map(i => i.domain))]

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
          <h1 className="text-2xl font-bold text-gray-900">Internships</h1>
          <p className="mt-1 text-sm text-gray-500">
            Browse and manage available internship opportunities.
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="btn btn-primary flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Internship
        </button>
      </div>

      {/* Search and Filter */}
      <div className="card p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="input pl-10"
              placeholder="Search internships..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Filter className="h-5 w-5 text-gray-400" />
            </div>
            <select
              className="input pl-10"
              value={filterDomain}
              onChange={(e) => setFilterDomain(e.target.value)}
            >
              <option value="">All Domains</option>
              {domains.map(domain => (
                <option key={domain} value={domain}>{domain}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Internships Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredInternships.map((internship) => (
          <div key={internship.id} className="card p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {internship.title}
                </h3>
                <div className="flex items-center text-sm text-gray-600 mb-2">
                  <Building className="h-4 w-4 mr-1" />
                  {internship.company}
                </div>
                <div className="flex items-center text-sm text-gray-600 mb-2">
                  <MapPin className="h-4 w-4 mr-1" />
                  {internship.location}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Tag className="h-4 w-4 mr-1" />
                  {internship.domain}
                </div>
              </div>
            </div>
            
            {internship.eligibility && internship.eligibility.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Requirements:</h4>
                <div className="flex flex-wrap gap-1">
                  {internship.eligibility.map((req, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-primary-100 text-primary-800"
                    >
                      {req}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                <CheckCircle className="h-3 w-3 mr-1" />
                Available
              </span>
            </div>
          </div>
        ))}
      </div>

      {filteredInternships.length === 0 && (
        <div className="text-center py-12">
          <Briefcase className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No internships found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}

      {/* Add Internship Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Internship</h3>
              <form onSubmit={handleAddInternship} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Title</label>
                  <input
                    type="text"
                    className="input mt-1"
                    value={newInternship.title}
                    onChange={(e) => setNewInternship({...newInternship, title: e.target.value})}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Domain</label>
                  <input
                    type="text"
                    className="input mt-1"
                    value={newInternship.domain}
                    onChange={(e) => setNewInternship({...newInternship, domain: e.target.value})}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Company</label>
                  <input
                    type="text"
                    className="input mt-1"
                    value={newInternship.company}
                    onChange={(e) => setNewInternship({...newInternship, company: e.target.value})}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Location</label>
                  <input
                    type="text"
                    className="input mt-1"
                    value={newInternship.location}
                    onChange={(e) => setNewInternship({...newInternship, location: e.target.value})}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Eligibility Requirements</label>
                  <div className="flex space-x-2 mt-1">
                    <input
                      type="text"
                      className="input flex-1"
                      placeholder="Add requirement"
                      value={newEligibility}
                      onChange={(e) => setNewEligibility(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addEligibility())}
                    />
                    <button
                      type="button"
                      onClick={addEligibility}
                      className="btn btn-secondary"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {newInternship.eligibility.map((req, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-primary-100 text-primary-800"
                      >
                        {req}
                        <button
                          type="button"
                          onClick={() => removeEligibility(req)}
                          className="ml-1 text-primary-600 hover:text-primary-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex space-x-3 pt-4">
                  <button
                    type="submit"
                    className="btn btn-primary flex-1"
                  >
                    Add Internship
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="btn btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
