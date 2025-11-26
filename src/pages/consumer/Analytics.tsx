import Sidebar from '../../components/Sidebar'

export default function ConsumerAnalytics() {
  const performanceData = [
    { month: 'Jan', tasks: 620, savings: 1850 },
    { month: 'Feb', tasks: 750, savings: 2100 },
    { month: 'Mar', tasks: 890, savings: 2450 },
    { month: 'Apr', tasks: 1020, savings: 2800 },
    { month: 'May', tasks: 1180, savings: 3200 },
    { month: 'Jun', tasks: 1350, savings: 3650 },
  ]

  const agentPerformance = [
    { name: 'Email Assistant', usage: 95, efficiency: 98, impact: 'High' },
    { name: 'Data Analyzer', usage: 78, efficiency: 95, impact: 'High' },
    { name: 'Content Writer', usage: 62, efficiency: 92, impact: 'Medium' },
    { name: 'Social Media Manager', usage: 88, efficiency: 97, impact: 'High' },
    { name: 'Meeting Scheduler', usage: 71, efficiency: 99, impact: 'Medium' },
  ]

  const timeAnalysis = [
    { category: 'Email Management', hours: 45, percentage: 30 },
    { category: 'Data Analysis', hours: 38, percentage: 25 },
    { category: 'Content Creation', hours: 28, percentage: 19 },
    { category: 'Social Media', hours: 25, percentage: 17 },
    { category: 'Scheduling', hours: 14, percentage: 9 },
  ]

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="consumer" />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Analytics Dashboard</h1>
          <p className="text-gray-600">Track your productivity gains and agent performance metrics</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <span className="text-green-600 text-sm font-semibold">+24%</span>
            </div>
            <p className="text-gray-600 text-sm mb-1">Productivity Gain</p>
            <p className="text-3xl font-bold text-gray-800">156%</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-green-600 text-sm font-semibold">+18%</span>
            </div>
            <p className="text-gray-600 text-sm mb-1">Time Saved</p>
            <p className="text-3xl font-bold text-gray-800">150 hrs</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-green-600 text-sm font-semibold">+15%</span>
            </div>
            <p className="text-gray-600 text-sm mb-1">Tasks This Month</p>
            <p className="text-3xl font-bold text-gray-800">1,350</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-green-600 text-sm font-semibold">+14%</span>
            </div>
            <p className="text-gray-600 text-sm mb-1">Cost Savings</p>
            <p className="text-3xl font-bold text-gray-800">$3,650</p>
          </div>
        </div>

        {/* Performance Over Time */}
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Performance Trends</h2>
          <div className="space-y-4">
            {performanceData.map((data, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-12 text-sm font-semibold text-gray-600">{data.month}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600">Tasks: {data.tasks}</span>
                    <span className="text-sm text-gray-600">Savings: ${data.savings}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all"
                      style={{ width: `${(data.tasks / 1350) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Agent Performance */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Agent Performance</h2>
            <div className="space-y-4">
              {agentPerformance.map((agent, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-800">{agent.name}</h3>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        agent.impact === 'High'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {agent.impact} Impact
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                        <span>Usage</span>
                        <span>{agent.usage}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${agent.usage}%` }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                        <span>Efficiency</span>
                        <span>{agent.efficiency}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${agent.efficiency}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Time Analysis */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Time Saved by Category</h2>
            <div className="mb-6">
              <div className="relative h-48 flex items-end justify-between space-x-2">
                {timeAnalysis.map((item, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div
                      className="w-full bg-gradient-to-t from-blue-500 to-purple-600 rounded-t-lg transition-all hover:opacity-80 cursor-pointer"
                      style={{ height: `${(item.hours / 45) * 100}%` }}
                    ></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              {timeAnalysis.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
                    <span className="text-sm text-gray-700">{item.category}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm font-semibold text-gray-800">{item.hours} hrs</span>
                    <span className="text-sm text-gray-500 w-12 text-right">{item.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">💡 AI-Powered Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
              <h3 className="font-semibold mb-2">Peak Productivity Hours</h3>
              <p className="text-sm text-blue-100">Your agents are most effective between 9 AM - 12 PM. Consider scheduling critical tasks during this window.</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
              <h3 className="font-semibold mb-2">Optimization Opportunity</h3>
              <p className="text-sm text-blue-100">Email Assistant can handle 23% more tasks. Consider adjusting its configuration for better efficiency.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
