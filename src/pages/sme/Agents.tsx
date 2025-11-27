import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'
import CreateAgentModal, { NewAgentData } from '../../components/CreateAgentModal'

interface Agent {
  id: number
  name: string
  category: string
  status: 'Published' | 'Draft'
  clients: number
  revenue: string
  rating: number
  reviews: number
  description: string
  monthlyGrowth: string
}

export default function SMEAgents() {
  const location = useLocation()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [agents, setAgents] = useState<Agent[]>([
    {
      id: 1,
      name: 'Enterprise CRM Bot',
      category: 'Business',
      status: 'Published',
      clients: 45,
      revenue: '$12,450',
      rating: 4.9,
      reviews: 128,
      description: 'Advanced CRM automation for enterprise clients with full integration support.',
      monthlyGrowth: '+15%',
    },
    {
      id: 2,
      name: 'Financial Analyzer Pro',
      category: 'Finance',
      status: 'Published',
      clients: 38,
      revenue: '$9,800',
      rating: 4.8,
      reviews: 95,
      description: 'Comprehensive financial analysis and reporting tool for businesses.',
      monthlyGrowth: '+12%',
    },
    {
      id: 3,
      name: 'Marketing Automation Suite',
      category: 'Marketing',
      status: 'Published',
      clients: 32,
      revenue: '$8,200',
      rating: 4.7,
      reviews: 87,
      description: 'Complete marketing automation with email, social media, and analytics.',
      monthlyGrowth: '+18%',
    },
    {
      id: 4,
      name: 'Customer Support AI',
      category: 'Support',
      status: 'Published',
      clients: 41,
      revenue: '$10,780',
      rating: 4.9,
      reviews: 142,
      description: '24/7 AI-powered customer support with multi-language capabilities.',
      monthlyGrowth: '+20%',
    },
    {
      id: 5,
      name: 'Inventory Manager',
      category: 'Operations',
      status: 'Draft',
      clients: 0,
      revenue: '$0',
      rating: 0,
      reviews: 0,
      description: 'Smart inventory tracking and management system.',
      monthlyGrowth: 'New',
    },
    {
      id: 6,
      name: 'HR Recruitment Bot',
      category: 'HR',
      status: 'Published',
      clients: 27,
      revenue: '$6,750',
      rating: 4.6,
      reviews: 64,
      description: 'Automates recruitment process from screening to interview scheduling.',
      monthlyGrowth: '+10%',
    },
  ])

  const categories = ['All', 'Business', 'Finance', 'Marketing', 'Support', 'Operations', 'HR']

  // Auto-open modal if navigated from dashboard
  useEffect(() => {
    if (location.state?.openCreateModal) {
      setIsModalOpen(true)
    }
  }, [location])

  const handleCreateAgent = (agentData: NewAgentData) => {
    const newAgent: Agent = {
      id: agents.length + 1,
      name: agentData.name,
      category: agentData.category,
      description: agentData.description,
      status: 'Draft',
      clients: 0,
      revenue: '$0',
      rating: 0,
      reviews: 0,
      monthlyGrowth: 'New',
    }
    setAgents([newAgent, ...agents])
    setIsModalOpen(false)
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="sme" />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">My Agents</h1>
            <p className="text-gray-600">Manage your AI agent portfolio and track performance</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
          >
            + Create New Agent
          </button>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-md p-6 text-white">
            <p className="text-purple-100 text-sm mb-1">Total Agents</p>
            <p className="text-4xl font-bold">{agents.length}</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-md p-6 text-white">
            <p className="text-green-100 text-sm mb-1">Published</p>
            <p className="text-4xl font-bold">{agents.filter(a => a.status === 'Published').length}</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md p-6 text-white">
            <p className="text-blue-100 text-sm mb-1">Total Clients</p>
            <p className="text-4xl font-bold">{agents.reduce((sum, a) => sum + a.clients, 0)}</p>
          </div>
          <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl shadow-md p-6 text-white">
            <p className="text-pink-100 text-sm mb-1">Total Revenue</p>
            <p className="text-4xl font-bold">$48K</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              className="px-4 py-2 rounded-lg font-medium transition-all bg-white border-2 border-gray-200 text-gray-700 hover:border-purple-500 hover:text-purple-600"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Agents Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {agents.map((agent) => (
            <div
              key={agent.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
                      {agent.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{agent.name}</h3>
                      <p className="text-sm text-gray-500">{agent.category}</p>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      agent.status === 'Published'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {agent.status}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4">{agent.description}</p>

                {agent.status === 'Published' && (
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(agent.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{agent.rating}</span>
                    <span className="text-sm text-gray-500">({agent.reviews} reviews)</span>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-purple-50 rounded-lg p-3 text-center">
                    <p className="text-xs text-gray-500 mb-1">Clients</p>
                    <p className="text-lg font-bold text-purple-600">{agent.clients}</p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-3 text-center">
                    <p className="text-xs text-gray-500 mb-1">Revenue</p>
                    <p className="text-lg font-bold text-green-600">{agent.revenue}</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-3 text-center">
                    <p className="text-xs text-gray-500 mb-1">Growth</p>
                    <p className="text-lg font-bold text-blue-600">{agent.monthlyGrowth}</p>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button className="flex-1 bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700 transition-colors">
                    Edit Agent
                  </button>
                  <button className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                    View Analytics
                  </button>
                  <button className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-gray-400 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Performance Insights */}
        <div className="mt-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-lg p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Boost Your Agent Performance</h2>
              <p className="text-purple-100">Get insights and recommendations to increase your revenue</p>
            </div>
            <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors">
              View Insights
            </button>
          </div>
        </div>
      </main>

      {/* Create Agent Modal */}
      <CreateAgentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreateAgent={handleCreateAgent}
      />
    </div>
  )
}
