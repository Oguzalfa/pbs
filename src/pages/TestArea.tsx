import { useState } from 'react'
import { FlaskConical, Play, Download, BarChart3, TrendingUp } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface TestInput {
  id: string
  name: string
  value: number
  category: string
  date: string
}

export default function TestArea() {
  const [inputs, setInputs] = useState<TestInput[]>([])
  const [formData, setFormData] = useState({
    name: '',
    value: 0,
    category: '',
    date: new Date().toISOString().split('T')[0],
  })
  const [results, setResults] = useState<any>(null)

  const categories = [
    'Kampanya Performansı',
    'Müşteri Memnuniyeti',
    'Dijital Metrikler',
    'Satış Dönüşümü',
    'Marka Bilinirliği',
    'Diğer',
  ]

  const handleAddInput = () => {
    if (formData.name.trim() && formData.value > 0) {
      const newInput: TestInput = {
        ...formData,
        id: Date.now().toString(),
      }
      setInputs([...inputs, newInput])
      setFormData({
        name: '',
        value: 0,
        category: '',
        date: new Date().toISOString().split('T')[0],
      })
    }
  }

  const handleRunTest = () => {
    if (inputs.length === 0) {
      alert('Lütfen önce veri girişi yapın')
      return
    }

    // Test analizi simülasyonu
    const analysis = {
      total: inputs.reduce((sum, input) => sum + input.value, 0),
      average: inputs.reduce((sum, input) => sum + input.value, 0) / inputs.length,
      max: Math.max(...inputs.map((i) => i.value)),
      min: Math.min(...inputs.map((i) => i.value)),
      categoryBreakdown: categories.map((cat) => ({
        category: cat,
        value: inputs
          .filter((i) => i.category === cat)
          .reduce((sum, i) => sum + i.value, 0),
        count: inputs.filter((i) => i.category === cat).length,
      })),
      trend: inputs.map((input, index) => ({
        name: input.name,
        value: input.value,
        index: index + 1,
      })),
      recommendations: generateRecommendations(inputs),
    }

    setResults(analysis)
  }

  const generateRecommendations = (data: TestInput[]) => {
    const recommendations = []
    const avg = data.reduce((sum, d) => sum + d.value, 0) / data.length

    if (avg < 50) {
      recommendations.push('Ortalama değer düşük. Kampanya stratejilerinizi gözden geçirin.')
    }
    if (data.length < 5) {
      recommendations.push('Daha fazla veri toplayarak analizi güçlendirin.')
    }
    if (data.some((d) => d.value > avg * 1.5)) {
      recommendations.push('Yüksek performans gösteren alanları ölçeklendirin.')
    }
    if (data.some((d) => d.value < avg * 0.5)) {
      recommendations.push('Düşük performanslı alanlara odaklanın ve iyileştirme yapın.')
    }

    return recommendations.length > 0
      ? recommendations
      : ['Verileriniz dengeli görünüyor. Mevcut stratejilerinizi sürdürebilirsiniz.']
  }

  const chartData = results
    ? results.categoryBreakdown.filter((item: any) => item.count > 0)
    : []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Test Alanı</h1>
          <p className="text-gray-600 mt-1">
            Veri girişi yapın ve analiz sonuçlarını görüntüleyin
          </p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={handleRunTest}
            disabled={inputs.length === 0}
            className="gradient-primary text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Play className="w-5 h-5" />
            Testi Çalıştır
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-primary-50 rounded-lg">
              <FlaskConical className="w-6 h-6 text-primary-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800">Veri Girişi</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Test Adı
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Örn: Ocak Kampanyası"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Değer
                </label>
                <input
                  type="number"
                  value={formData.value}
                  onChange={(e) =>
                    setFormData({ ...formData, value: parseFloat(e.target.value) || 0 })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="0"
                  min="0"
                  step="0.01"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tarih
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Kategori
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="">Seçiniz</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleAddInput}
              className="w-full gradient-secondary text-white py-3 rounded-xl font-semibold hover:shadow-lg flex items-center justify-center gap-2"
            >
              <FlaskConical className="w-5 h-5" />
              Veri Ekle
            </button>
          </div>

          {/* Inputs List */}
          {inputs.length > 0 && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Eklenen Veriler ({inputs.length})
              </h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {inputs.map((input) => (
                  <div
                    key={input.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <p className="text-sm font-medium text-gray-800">{input.name}</p>
                      <p className="text-xs text-gray-500">
                        {input.category} • {input.value}
                      </p>
                    </div>
                    <button
                      onClick={() => setInputs(inputs.filter((i) => i.id !== input.id))}
                      className="text-red-500 hover:text-red-700 text-sm"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-secondary-50 rounded-lg">
              <BarChart3 className="w-6 h-6 text-secondary-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800">Test Sonuçları</h2>
          </div>

          {!results ? (
            <div className="text-center py-12">
              <TrendingUp className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Testi çalıştırmak için veri girişi yapın</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Summary Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary-50 rounded-xl p-4">
                  <p className="text-sm text-gray-600 mb-1">Toplam</p>
                  <p className="text-2xl font-bold text-primary-700">{results.total.toFixed(2)}</p>
                </div>
                <div className="bg-secondary-50 rounded-xl p-4">
                  <p className="text-sm text-gray-600 mb-1">Ortalama</p>
                  <p className="text-2xl font-bold text-secondary-700">
                    {results.average.toFixed(2)}
                  </p>
                </div>
                <div className="bg-green-50 rounded-xl p-4">
                  <p className="text-sm text-gray-600 mb-1">Maksimum</p>
                  <p className="text-2xl font-bold text-green-700">{results.max.toFixed(2)}</p>
                </div>
                <div className="bg-red-50 rounded-xl p-4">
                  <p className="text-sm text-gray-600 mb-1">Minimum</p>
                  <p className="text-2xl font-bold text-red-700">{results.min.toFixed(2)}</p>
                </div>
              </div>

              {/* Chart */}
              {chartData.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Kategori Dağılımı</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="category" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#1a91b9" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}

              {/* Recommendations */}
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Öneriler</h3>
                <ul className="space-y-2">
                  {results.recommendations.map((rec: string, index: number) => (
                    <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-primary-500 mt-1">•</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Trend Chart */}
              {results.trend.length > 1 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Trend Analizi</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={results.trend}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="value" stroke="#69c3a5" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}



