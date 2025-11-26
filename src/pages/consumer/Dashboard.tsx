import Sidebar from '../../components/Sidebar'
import { useAuth } from '../../context/AuthContext'

export default function ConsumerDashboard() {
  const { user } = useAuth()

  const stats = [
    { label: 'Active Agents', value: '12', change: '+3', icon: '🤖' },
    { label: 'Tasks Completed', value: '847', change: '+127', icon: '✅' },
    { label: 'Total Savings', value: '$2,450', change: '+$340', icon: '💰' },
    { label: 'Efficiency', value: '94%', change: '+5%', icon: '📊' },
  ]

  const recentAgents = [
    { id: 1, name: 'Email Assistant', status: 'Active', tasks: 45, efficiency: 98 },
    { id: 2, name: 'Data Analyzer', status: 'Active', tasks: 32, efficiency: 95 },
    { id: 3, name: 'Content Writer', status: 'Idle', tasks: 18, efficiency: 92 },
    { id: 4, name: 'Social Media Manager', status: 'Active', tasks: 56, efficiency: 97 },
  ]

  const recentActivities = [
    { id: 1, agent: 'Email Assistant', action: 'Processed 23 emails', time: '5 min ago' },
    { id: 2, agent: 'Data Analyzer', action: 'Generated monthly report', time: '1 hour ago' },
    { id: 3, agent: 'Content Writer', action: 'Created 3 blog posts', time: '2 hours ago' },
    { id: 4, agent: 'Social Media Manager', action: 'Scheduled 15 posts', time: '3 hours ago' },
  ]

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="consumer" />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome back, {user?.name}! 👋
          </h1>
          <p className="text-gray-600">Here's what's happening with your agents today.</p>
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
          {/* Active Agents */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Active Agents</h2>
              <button className="text-blue-600 hover:text-blue-700 font-semibold text-sm">
                View All →
              </button>
            </div>
            <div className="space-y-4">
              {recentAgents.map((agent) => (
                <div
                  key={agent.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                      {agent.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{agent.name}</h3>
                      <p className="text-sm text-gray-500">{agent.tasks} tasks completed</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        agent.status === 'Active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      {agent.status}
                    </span>
                    <p className="text-sm text-gray-600 mt-1">{agent.efficiency}% efficient</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Recent Activity</h2>
              <button className="text-blue-600 hover:text-blue-700 font-semibold text-sm">
                View All →
              </button>
            </div>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{activity.agent}</p>
                    <p className="text-sm text-gray-600">{activity.action}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">Ready to boost your productivity?</h2>
          <p className="mb-6 text-blue-100">Discover new agents tailored to your needs</p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Browse Agents
            </button>
            <button className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-400 transition-colors border-2 border-white">
              Upgrade Plan
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
