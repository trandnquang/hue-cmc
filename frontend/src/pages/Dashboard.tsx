export default function Dashboard() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Wardrobe Overview</h1>
        <div className="flex gap-4">
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl shadow-sm hover:bg-gray-50 hover:shadow transition-all font-medium">
            Export Report
          </button>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl shadow-md shadow-indigo-200 hover:bg-indigo-700 hover:shadow-lg transition-all font-medium">
            + New Contract
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* KPI Cards */}
        {[
          { label: 'Active Rentals', value: '24', trend: '+12%', color: 'from-blue-500 to-indigo-500' },
          { label: 'Overdue Returns', value: '3', trend: '-2%', color: 'from-rose-500 to-red-500' },
          { label: 'Today Revenue', value: '₫4.2M', trend: '+24%', color: 'from-emerald-400 to-teal-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity -mr-10 -mt-10`} />
            <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
            <div className="flex items-baseline gap-2">
              <h2 className="text-4xl font-extrabold text-gray-900">{stat.value}</h2>
              <span className={`text-sm font-semibold ${stat.trend.startsWith('+') ? 'text-emerald-600' : 'text-rose-600'}`}>
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Transactions</h2>
        <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50">
          <p className="text-gray-400 font-medium">Chart Visualization Placeholder</p>
        </div>
      </div>
    </div>
  );
}
