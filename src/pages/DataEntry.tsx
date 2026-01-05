import { useState } from 'react'
import { Save, Plus, Trash2, FileText, Calendar, DollarSign } from 'lucide-react'

interface DataEntry {
  id: string
  date: string
  category: string
  description: string
  amount: number
  channel: string
  notes: string
}

export default function DataEntry() {
  const [entries, setEntries] = useState<DataEntry[]>([])
  const [formData, setFormData] = useState<Omit<DataEntry, 'id'>>({
    date: new Date().toISOString().split('T')[0],
    category: '',
    description: '',
    amount: 0,
    channel: '',
    notes: '',
  })
  const [showForm, setShowForm] = useState(false)

  const categories = [
    'Dijital Pazarlama',
    'Geleneksel Medya',
    'Etkinlikler',
    'İş Ortaklıkları',
    'Araştırma & Analiz',
    'Diğer',
  ]

  const channels = [
    'Web Sitesi',
    'Sosyal Medya',
    'TV Reklamları',
    'Radyo',
    'Gazete/Dergi',
    'Açık Hava',
    'Etkinlik',
    'E-posta',
    'SMS',
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newEntry: DataEntry = {
      ...formData,
      id: Date.now().toString(),
    }
    setEntries([...entries, newEntry])
    setFormData({
      date: new Date().toISOString().split('T')[0],
      category: '',
      description: '',
      amount: 0,
      channel: '',
      notes: '',
    })
    setShowForm(false)
  }

  const handleDelete = (id: string) => {
    setEntries(entries.filter((entry) => entry.id !== id))
  }

  const totalAmount = entries.reduce((sum, entry) => sum + entry.amount, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Veri Girişi</h1>
          <p className="text-gray-600 mt-1">Pazarlama verilerinizi sisteme giriniz</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="gradient-primary text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Yeni Kayıt
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Toplam Kayıt</p>
              <p className="text-2xl font-bold text-gray-800">{entries.length}</p>
            </div>
            <FileText className="w-8 h-8 text-primary-500" />
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Toplam Bütçe</p>
              <p className="text-2xl font-bold text-gray-800">
                {totalAmount.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-secondary-500" />
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Bu Ay</p>
              <p className="text-2xl font-bold text-gray-800">
                {entries.filter(
                  (e) => new Date(e.date).getMonth() === new Date().getMonth()
                ).length}
              </p>
            </div>
            <Calendar className="w-8 h-8 text-accent-500" />
          </div>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Yeni Veri Girişi</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tarih
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kategori
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                >
                  <option value="">Seçiniz</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Açıklama
                </label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Kampanya veya aktivite açıklaması"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tutar (₺)
                </label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kanal
                </label>
                <select
                  value={formData.channel}
                  onChange={(e) => setFormData({ ...formData, channel: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                >
                  <option value="">Seçiniz</option>
                  {channels.map((ch) => (
                    <option key={ch} value={ch}>
                      {ch}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notlar
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                rows={4}
                placeholder="Ek notlar veya açıklamalar..."
              />
            </div>
            <div className="flex gap-4">
              <button
                type="submit"
                className="gradient-primary text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg flex items-center gap-2"
              >
                <Save className="w-5 h-5" />
                Kaydet
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-6 py-3 border border-gray-300 rounded-xl font-semibold text-gray-700 hover:bg-gray-50"
              >
                İptal
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Entries List */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Kayıtlı Veriler</h2>
        {entries.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Henüz kayıt bulunmamaktadır</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Tarih</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Kategori</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Açıklama</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Kanal</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Tutar</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">İşlem</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr key={entry.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-700">
                      {new Date(entry.date).toLocaleDateString('tr-TR')}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-700">{entry.category}</td>
                    <td className="py-3 px-4 text-sm text-gray-700">{entry.description}</td>
                    <td className="py-3 px-4 text-sm text-gray-700">{entry.channel}</td>
                    <td className="py-3 px-4 text-sm font-semibold text-gray-800 text-right">
                      {entry.amount.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => handleDelete(entry.id)}
                        className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}



