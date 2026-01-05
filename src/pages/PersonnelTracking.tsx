import { useState } from 'react'
import { Plus, Save, Star, TrendingUp, Award, Users, Target } from 'lucide-react'

interface Personnel {
  id: string
  name: string
  department: string
  position: string
  score: number
  tasks: number
  completed: number
  lastUpdate: string
}

export default function PersonnelTracking() {
  const [personnel, setPersonnel] = useState<Personnel[]>([
    {
      id: '1',
      name: 'Ahmet Yılmaz',
      department: 'Pazarlama',
      position: 'Pazarlama Uzmanı',
      score: 85,
      tasks: 12,
      completed: 10,
      lastUpdate: '2024-01-15',
    },
    {
      id: '2',
      name: 'Ayşe Demir',
      department: 'İletişim',
      position: 'İletişim Sorumlusu',
      score: 92,
      tasks: 8,
      completed: 8,
      lastUpdate: '2024-01-15',
    },
    {
      id: '3',
      name: 'Mehmet Kaya',
      department: 'Pazarlama',
      position: 'Dijital Pazarlama Uzmanı',
      score: 78,
      tasks: 15,
      completed: 11,
      lastUpdate: '2024-01-14',
    },
    {
      id: '4',
      name: 'Zeynep Öz',
      department: 'İletişim',
      position: 'Medya İlişkileri',
      score: 88,
      tasks: 10,
      completed: 9,
      lastUpdate: '2024-01-15',
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    department: '',
    position: '',
    score: 0,
    tasks: 0,
    completed: 0,
  })

  const departments = ['Pazarlama', 'İletişim', 'Dijital', 'Etkinlik', 'Araştırma']

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50'
    if (score >= 75) return 'text-blue-600 bg-blue-50'
    if (score >= 60) return 'text-yellow-600 bg-yellow-50'
    return 'text-red-600 bg-red-50'
  }

  const getScoreLabel = (score: number) => {
    if (score >= 90) return 'Mükemmel'
    if (score >= 75) return 'İyi'
    if (score >= 60) return 'Orta'
    return 'Geliştirilmeli'
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newPersonnel: Personnel = {
      ...formData,
      id: Date.now().toString(),
      lastUpdate: new Date().toISOString().split('T')[0],
    }
    setPersonnel([...personnel, newPersonnel])
    setFormData({
      name: '',
      department: '',
      position: '',
      score: 0,
      tasks: 0,
      completed: 0,
    })
    setShowForm(false)
  }

  const updateScore = (id: string, newScore: number) => {
    setPersonnel(
      personnel.map((p) =>
        p.id === id ? { ...p, score: newScore, lastUpdate: new Date().toISOString().split('T')[0] } : p
      )
    )
  }

  const avgScore = personnel.length > 0
    ? Math.round(personnel.reduce((sum, p) => sum + p.score, 0) / personnel.length)
    : 0

  const totalTasks = personnel.reduce((sum, p) => sum + p.tasks, 0)
  const totalCompleted = personnel.reduce((sum, p) => sum + p.completed, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Personel Takip ve Puanlama</h1>
          <p className="text-gray-600 mt-1">Personel performansını takip edin ve değerlendirin</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="gradient-primary text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Yeni Personel
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Toplam Personel</p>
              <p className="text-2xl font-bold text-gray-800">{personnel.length}</p>
            </div>
            <Users className="w-8 h-8 text-primary-500" />
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Ortalama Puan</p>
              <p className="text-2xl font-bold text-gray-800">{avgScore}</p>
            </div>
            <Star className="w-8 h-8 text-secondary-500" />
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Toplam Görev</p>
              <p className="text-2xl font-bold text-gray-800">{totalTasks}</p>
            </div>
            <Target className="w-8 h-8 text-accent-500" />
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Tamamlanan</p>
              <p className="text-2xl font-bold text-gray-800">{totalCompleted}</p>
            </div>
            <Award className="w-8 h-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Yeni Personel Ekle</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ad Soyad
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Departman
                </label>
                <select
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                >
                  <option value="">Seçiniz</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pozisyon
                </label>
                <input
                  type="text"
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Başlangıç Puanı
                </label>
                <input
                  type="number"
                  value={formData.score}
                  onChange={(e) => setFormData({ ...formData, score: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  min="0"
                  max="100"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Toplam Görev
                </label>
                <input
                  type="number"
                  value={formData.tasks}
                  onChange={(e) => setFormData({ ...formData, tasks: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  min="0"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tamamlanan
                </label>
                <input
                  type="number"
                  value={formData.completed}
                  onChange={(e) => setFormData({ ...formData, completed: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  min="0"
                  required
                />
              </div>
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

      {/* Personnel List */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Personel Listesi</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {personnel.map((person) => (
            <div
              key={person.id}
              className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{person.name}</h3>
                  <p className="text-sm text-gray-600">{person.position}</p>
                  <p className="text-xs text-gray-500 mt-1">{person.department}</p>
                </div>
                <div className={`px-3 py-1 rounded-lg text-sm font-semibold ${getScoreColor(person.score)}`}>
                  {person.score}
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600">Performans</span>
                    <span className="font-medium">{getScoreLabel(person.score)}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        person.score >= 90
                          ? 'bg-green-500'
                          : person.score >= 75
                          ? 'bg-blue-500'
                          : person.score >= 60
                          ? 'bg-yellow-500'
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${person.score}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Görevler</span>
                  <span className="font-medium">
                    {person.completed} / {person.tasks}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <TrendingUp className="w-4 h-4" />
                  <span>Son güncelleme: {new Date(person.lastUpdate).toLocaleDateString('tr-TR')}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => updateScore(person.id, Math.min(100, person.score + 5))}
                  className="flex-1 px-4 py-2 bg-primary-50 text-primary-700 rounded-lg hover:bg-primary-100 text-sm font-medium transition-colors"
                >
                  +5 Puan
                </button>
                <button
                  onClick={() => updateScore(person.id, Math.max(0, person.score - 5))}
                  className="flex-1 px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 text-sm font-medium transition-colors"
                >
                  -5 Puan
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}



