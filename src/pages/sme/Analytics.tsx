import Sidebar from '../../components/Sidebar'

export default function SMEAnalytics() {
  const revenueData = [
    { month: 'Jan', revenue: 28500, clients: 98 },
    { month: 'Feb', revenue: 32100, clients: 112 },
    { month: 'Mar', revenue: 36800, clients: 128 },
    { month: 'Apr', revenue: 39200, clients: 142 },
    { month: 'May', revenue: 42500, clients: 151 },
    { month: 'Jun', revenue: 45230, clients: 156 },
  ]

  const agentRevenue = [
    { name: 'Enterprise CRM Bot', revenue: 12450, growth: 15, clients: 45 },
    { name: 'Customer Support AI', revenue: 10780, growth: 20, clients: 41 },
    { name: 'Financial Analyzer', revenue: 9800, growth: 12, clients: 38 },
    { name: 'Marketing Automation', revenue: 8200, growth: 18, clients: 32 },
  ]

  const clientSegments = [
    { segment: 'Enterprise', count: 42, revenue: 18900, percentage: 42 },
    { segment: 'Mid-Market', count: 65, revenue: 15600, percentage: 35 },
    { segment: 'Small Business', count: 49, revenue: 10730, percentage: 23 },
  ]

  const marketInsights = [
    { metric: 'Customer Retention', value: '94%', trend: '+3%', status: 'excellent' },
    { metric: 'Avg. Revenue per Client', value: '$290', trend: '+12%', status: 'good' },
    { metric: 'Churn Rate', value: '6%', trend: '-2%', status: 'excellent' },
    { metric: 'Net Promoter Score', value: '72', trend: '+8', status: 'good' },
  ]

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="sme" />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Business Analytics</h1>
          <p className="text-gray-600">Monitor your revenue, client growth, and agent performance</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-green-600 text-sm font-semibold">+12.5%</span>
            </div>
            <p className="text-gray-600 text-sm mb-1">Monthly Revenue</p>
            <p className="text-3xl font-bold text-gray-800">$45,230</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <span className="text-green-600 text-sm font-semibold">+23</span>
            </div>
            <p className="text-gray-600 text-sm mb-1">Active Clients</p>
            <p className="text-3xl font-bold text-gray-800">156</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <span className="text-green-600 text-sm font-semibold">+18%</span>
            </div>
            <p className="text-gray-600 text-sm mb-1">Growth Rate</p>
            <p className="text-3xl font-bold text-gray-800">58.6%</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <span className="text-green-600 text-sm font-semibold">+0.3</span>
            </div>
            <p className="text-gray-600 text-sm mb-1">Avg. Rating</p>
            <p className="text-3xl font-bold text-gray-800">4.8</p>
          </div>
        </div>

        {/* Revenue Trend */}
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Revenue & Client Growth Trend</h2>
          <div className="space-y-4">
            {revenueData.map((data, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-12 text-sm font-semibold text-gray-600">{data.month}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600">Revenue: ${(data.revenue / 1000).toFixed(1)}K</span>
                    <span className="text-sm text-gray-600">Clients: {data.clients}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-pink-600 h-3 rounded-full transition-all"
                      style={{ width: `${(data.revenue / 45230) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Revenue Agents */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Top Revenue Generating Agents</h2>
            <div className="space-y-4">
              {agentRevenue.map((agent, index) => (
                <div key={index} className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-gray-800">{agent.name}</h3>
                    <span className="text-green-600 text-sm font-semibold bg-green-100 px-2 py-1 rounded-full">
                      +{agent.growth}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl font-bold text-purple-600">${agent.revenue.toLocaleString()}</span>
                    <span className="text-sm text-gray-600">{agent.clients} clients</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-pink-600 h-2 rounded-full"
                      style={{ width: `${(agent.revenue / 12450) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Client Segments */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Client Segments</h2>
            <div className="space-y-4 mb-6">
              {clientSegments.map((segment, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-800">{segment.segment}</h3>
                    <span className="text-sm font-semibold text-purple-600">{segment.percentage}%</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">{segment.count} clients</span>
                    <span className="text-lg font-bold text-gray-800">${segment.revenue.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-purple-500 h-2 rounded-full"
                      style={{ width: `${segment.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between font-semibold">
                <span className="text-gray-700">Total Revenue</span>
                <span className="text-2xl text-purple-600">$45,230</span>
              </div>
            </div>
          </div>
        </div>

        {/* Market Insights */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {marketInsights.map((insight, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <p className="text-sm text-gray-600 mb-2">{insight.metric}</p>
              <p className="text-3xl font-bold text-gray-800 mb-2">{insight.value}</p>
              <div className="flex items-center space-x-2">
                <span
                  className={`text-sm font-semibold ${
                    insight.status === 'excellent' ? 'text-green-600' : 'text-blue-600'
                  }`}
                >
                  {insight.trend}
                </span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    insight.status === 'excellent'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-blue-100 text-blue-700'
                  }`}
                >
                  {insight.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Strategic Insights */}
        <div className="mt-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">📊 Strategic Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
              <h3 className="font-semibold mb-2">Growth Opportunity</h3>
              <p className="text-sm text-purple-100">Enterprise segment shows 42% revenue share. Focus marketing efforts here for maximum ROI.</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
              <h3 className="font-semibold mb-2">Customer Success</h3>
              <p className="text-sm text-purple-100">94% retention rate is excellent. Consider referral programs to leverage satisfied customers.</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
              <h3 className="font-semibold mb-2">Product Expansion</h3>
              <p className="text-sm text-purple-100">Customer Support AI growing 20% monthly. Consider creating complementary agents.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
