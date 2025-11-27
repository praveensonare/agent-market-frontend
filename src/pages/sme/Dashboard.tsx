import { useNavigate } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'
import { useAuth } from '../../context/AuthContext'

export default function SMEDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const stats = [
    { label: 'Total Revenue', value: '$45,230', change: '+12.5%', icon: '💵' },
    { label: 'Active Clients', value: '156', change: '+23', icon: '👥' },
    { label: 'Agents Deployed', value: '34', change: '+5', icon: '🤖' },
    { label: 'Success Rate', value: '98.5%', change: '+2.3%', icon: '🎯' },
  ]

  const topAgents = [
    { id: 1, name: 'Enterprise CRM Bot', clients: 45, revenue: '$12,450', rating: 4.9 },
    { id: 2, name: 'Financial Analyzer', clients: 38, revenue: '$9,800', rating: 4.8 },
    { id: 3, name: 'Marketing Automation', clients: 32, revenue: '$8,200', rating: 4.7 },
    { id: 4, name: 'Customer Support AI', clients: 41, revenue: '$10,780', rating: 4.9 },
  ]

  const recentOrders = [
    { id: 1, client: 'Acme Corp', agent: 'Enterprise CRM Bot', status: 'Active', amount: '$1,200' },
    { id: 2, client: 'Tech Solutions', agent: 'Financial Analyzer', status: 'Pending', amount: '$850' },
    { id: 3, client: 'Digital Media Co', agent: 'Marketing Automation', status: 'Active', amount: '$950' },
    { id: 4, client: 'Global Services', agent: 'Customer Support AI', status: 'Active', amount: '$1,100' },
  ]

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="sme" />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            SME Dashboard - Welcome, {user?.name}! 🚀
          </h1>
          <p className="text-gray-600">Monitor your agent marketplace performance and grow your business.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">{stat.icon}</span>
                <span className="text-green-600 text-sm font-semibold bg-green-100 px-2 py-1 rounded-full">
                  {stat.change}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Performing Agents */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Top Performing Agents</h2>
              <button className="text-purple-600 hover:text-purple-700 font-semibold text-sm">
                View All →
              </button>
            </div>
            <div className="space-y-4">
              {topAgents.map((agent) => (
                <div
                  key={agent.id}
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center text-white font-bold">
                      {agent.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{agent.name}</h3>
                      <p className="text-sm text-gray-500">{agent.clients} active clients</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-800">{agent.revenue}</p>
                    <div className="flex items-center space-x-1 mt-1">
                      <span className="text-yellow-500">⭐</span>
                      <span className="text-sm text-gray-600">{agent.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Orders */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Recent Orders</h2>
              <button className="text-purple-600 hover:text-purple-700 font-semibold text-sm">
                View All →
              </button>
            </div>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-800">{order.client}</h3>
                    <span className="font-bold text-purple-600">{order.amount}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{order.agent}</p>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      order.status === 'Active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Revenue Chart Placeholder */}
        <div className="mt-8 bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Revenue Overview</h2>
          <div className="h-64 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <svg className="w-16 h-16 mx-auto text-purple-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
              </svg>
              <p className="text-gray-600 font-semibold">Revenue chart visualization</p>
              <p className="text-sm text-gray-500 mt-2">Monthly performance metrics</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">Grow Your Agent Business</h2>
          <p className="mb-6 text-purple-100">Create new agents and reach more customers</p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => navigate('/sme/agent', { state: { openCreateModal: true } })}
              className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors"
            >
              Create New Agent
            </button>
            <button className="bg-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-400 transition-colors border-2 border-white">
              Marketing Tools
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
