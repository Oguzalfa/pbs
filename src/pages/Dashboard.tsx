import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp, Users, DollarSign, Target, Activity, Award } from 'lucide-react'

const data = [
  { name: 'Ocak', pazarlama: 45, satış: 38, hedef: 50 },
  { name: 'Şubat', pazarlama: 52, satış: 42, hedef: 50 },
  { name: 'Mart', pazarlama: 48, satış: 45, hedef: 50 },
  { name: 'Nisan', pazarlama: 61, satış: 55, hedef: 50 },
  { name: 'Mayıs', pazarlama: 55, satış: 52, hedef: 50 },
  { name: 'Haziran', pazarlama: 67, satış: 60, hedef: 50 },
]

const pieData = [
  { name: 'Dijital Pazarlama', value: 35, color: '#1a91b9' },
  { name: 'Geleneksel Medya', value: 25, color: '#69c3a5' },
  { name: 'Etkinlikler', value: 20, color: '#ff9b69' },
  { name: 'İş Ortaklıkları', value: 20, color: '#8b5cf6' },
]

const stats = [
  {
    name: 'Toplam Kampanya',
    value: '24',
    change: '+12.5%',
    icon: Target,
    color: 'text-primary-600',
    bgColor: 'bg-primary-50',
  },
  {
    name: 'Aktif Personel',
    value: '18',
    change: '+5.2%',
    icon: Users,
    color: 'text-secondary-600',
    bgColor: 'bg-secondary-50',
  },
  {
    name: 'Pazarlama Bütçesi',
    value: '₺2.4M',
    change: '+8.1%',
    icon: DollarSign,
    color: 'text-accent-600',
    bgColor: 'bg-accent-50',
  },
  {
    name: 'ROI Ortalaması',
    value: '4.2x',
    change: '+15.3%',
    icon: TrendingUp,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.name}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.bgColor} p-3 rounded-xl`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <span className="text-sm font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-lg">
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</h3>
              <p className="text-sm text-gray-600">{stat.name}</p>
            </div>
          )
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Aylık Performans</h3>
            <Activity className="w-5 h-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="pazarlama" fill="#1a91b9" name="Pazarlama" />
              <Bar dataKey="satış" fill="#69c3a5" name="Satış" />
              <Bar dataKey="hedef" fill="#ff9b69" name="Hedef" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Kanal Dağılımı</h3>
            <Award className="w-5 h-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Line Chart */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">Trend Analizi</h3>
          <TrendingUp className="w-5 h-5 text-gray-400" />
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="pazarlama" stroke="#1a91b9" strokeWidth={2} name="Pazarlama" />
            <Line type="monotone" dataKey="satış" stroke="#69c3a5" strokeWidth={2} name="Satış" />
            <Line type="monotone" dataKey="hedef" stroke="#ff9b69" strokeWidth={2} name="Hedef" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Son Aktiviteler</h3>
        <div className="space-y-4">
          {[
            { action: 'Yeni kampanya oluşturuldu', user: 'Ahmet Yılmaz', time: '2 saat önce' },
            { action: 'SWOT analizi tamamlandı', user: 'Ayşe Demir', time: '5 saat önce' },
            { action: 'Personel puanlama güncellendi', user: 'Mehmet Kaya', time: '1 gün önce' },
            { action: 'Aylık rapor hazırlandı', user: 'Zeynep Öz', time: '2 gün önce' },
          ].map((activity, index) => (
            <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">{activity.action}</p>
                <p className="text-xs text-gray-500">{activity.user} • {activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}



