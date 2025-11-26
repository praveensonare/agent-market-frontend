import Sidebar from '../../components/Sidebar'

export default function ConsumerAgents() {
  const agents = [
    {
      id: 1,
      name: 'Email Assistant',
      category: 'Productivity',
      status: 'Active',
      tasksCompleted: 1234,
      efficiency: 98,
      monthlyCost: '$29',
      description: 'Automatically manages your inbox, prioritizes emails, and drafts responses.',
      lastActive: '2 min ago',
    },
    {
      id: 2,
      name: 'Data Analyzer',
      category: 'Analytics',
      status: 'Active',
      tasksCompleted: 856,
      efficiency: 95,
      monthlyCost: '$49',
      description: 'Analyzes data patterns, generates insights, and creates visual reports.',
      lastActive: '1 hour ago',
    },
    {
      id: 3,
      name: 'Content Writer',
      category: 'Creative',
      status: 'Idle',
      tasksCompleted: 432,
      efficiency: 92,
      monthlyCost: '$39',
      description: 'Creates engaging content, blog posts, and social media updates.',
      lastActive: '3 hours ago',
    },
    {
      id: 4,
      name: 'Social Media Manager',
      category: 'Marketing',
      status: 'Active',
      tasksCompleted: 2145,
      efficiency: 97,
      monthlyCost: '$35',
      description: 'Schedules posts, engages with followers, and tracks social metrics.',
      lastActive: '15 min ago',
    },
    {
      id: 5,
      name: 'Meeting Scheduler',
      category: 'Productivity',
      status: 'Active',
      tasksCompleted: 567,
      efficiency: 99,
      monthlyCost: '$25',
      description: 'Coordinates calendars, schedules meetings, and sends reminders.',
      lastActive: '30 min ago',
    },
    {
      id: 6,
      name: 'Research Assistant',
      category: 'Research',
      status: 'Idle',
      tasksCompleted: 289,
      efficiency: 94,
      monthlyCost: '$45',
      description: 'Conducts research, summarizes findings, and compiles reports.',
      lastActive: '5 hours ago',
    },
  ]

  const categories = ['All', 'Productivity', 'Analytics', 'Creative', 'Marketing', 'Research']

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="consumer" />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">My Agents</h1>
          <p className="text-gray-600">Manage and monitor all your AI agents in one place</p>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md p-6 text-white">
            <p className="text-blue-100 text-sm mb-1">Total Agents</p>
            <p className="text-4xl font-bold">{agents.length}</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-md p-6 text-white">
            <p className="text-green-100 text-sm mb-1">Active Now</p>
            <p className="text-4xl font-bold">{agents.filter(a => a.status === 'Active').length}</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-md p-6 text-white">
            <p className="text-purple-100 text-sm mb-1">Total Tasks</p>
            <p className="text-4xl font-bold">{agents.reduce((sum, a) => sum + a.tasksCompleted, 0).toLocaleString()}</p>
          </div>
          <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl shadow-md p-6 text-white">
            <p className="text-pink-100 text-sm mb-1">Avg Efficiency</p>
            <p className="text-4xl font-bold">{Math.round(agents.reduce((sum, a) => sum + a.efficiency, 0) / agents.length)}%</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              className="px-4 py-2 rounded-lg font-medium transition-all bg-white border-2 border-gray-200 text-gray-700 hover:border-blue-500 hover:text-blue-600"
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
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
                      {agent.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{agent.name}</h3>
                      <p className="text-sm text-gray-500">{agent.category}</p>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      agent.status === 'Active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    {agent.status}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4">{agent.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">Tasks Completed</p>
                    <p className="text-lg font-bold text-gray-800">{agent.tasksCompleted.toLocaleString()}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">Efficiency</p>
                    <p className="text-lg font-bold text-gray-800">{agent.efficiency}%</p>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Last active: {agent.lastActive}</span>
                  </div>
                  <span className="text-lg font-bold text-blue-600">{agent.monthlyCost}/mo</span>
                </div>

                <div className="flex space-x-2">
                  <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                    Configure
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

        {/* Add Agent CTA */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-2">Need More Agents?</h2>
          <p className="mb-6 text-blue-100">Explore our marketplace to find the perfect AI agent for your needs</p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
            Browse Marketplace
          </button>
        </div>
      </main>
    </div>
  )
}
