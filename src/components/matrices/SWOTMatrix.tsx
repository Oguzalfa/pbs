import { useState } from 'react'
import { Plus, Save } from 'lucide-react'

interface SWOTData {
  strengths: string[]
  weaknesses: string[]
  opportunities: string[]
  threats: string[]
}

export default function SWOTMatrix() {
  const [data, setData] = useState<SWOTData>({
    strengths: [],
    weaknesses: [],
    opportunities: [],
    threats: [],
  })
  const [newItem, setNewItem] = useState({ category: 'strengths', text: '' })

  const categories = [
    { key: 'strengths', label: 'Güçlü Yönler', color: 'bg-green-50 border-green-200 text-green-800' },
    { key: 'weaknesses', label: 'Zayıf Yönler', color: 'bg-red-50 border-red-200 text-red-800' },
    { key: 'opportunities', label: 'Fırsatlar', color: 'bg-blue-50 border-blue-200 text-blue-800' },
    { key: 'threats', label: 'Tehditler', color: 'bg-orange-50 border-orange-200 text-orange-800' },
  ]

  const handleAdd = () => {
    if (newItem.text.trim()) {
      setData({
        ...data,
        [newItem.category]: [...data[newItem.category as keyof SWOTData], newItem.text],
      })
      setNewItem({ category: 'strengths', text: '' })
    }
  }

  const handleRemove = (category: keyof SWOTData, index: number) => {
    const newArray = [...data[category]]
    newArray.splice(index, 1)
    setData({ ...data, [category]: newArray })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">SWOT Analizi</h2>
        <p className="text-gray-600">
          İşletmenizin güçlü yönlerini, zayıf yönlerini, fırsatlarını ve tehditlerini analiz edin
        </p>
      </div>

      {/* Add New Item */}
      <div className="bg-gray-50 rounded-xl p-4">
        <div className="flex gap-4">
          <select
            value={newItem.category}
            onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            {categories.map((cat) => (
              <option key={cat.key} value={cat.key}>
                {cat.label}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={newItem.text}
            onChange={(e) => setNewItem({ ...newItem, text: e.target.value })}
            onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="Yeni öğe ekleyin..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          />
          <button
            onClick={handleAdd}
            className="gradient-primary text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Ekle
          </button>
        </div>
      </div>

      {/* Matrix Grid */}
      <div className="grid grid-cols-2 gap-4">
        {categories.map((category) => (
          <div
            key={category.key}
            className={`${category.color} border-2 rounded-xl p-4 min-h-[300px]`}
          >
            <h3 className="font-bold text-lg mb-4">{category.label}</h3>
            <div className="space-y-2">
              {data[category.key as keyof SWOTData].map((item, index) => (
                <div
                  key={index}
                  className="bg-white/80 rounded-lg p-3 flex items-center justify-between"
                >
                  <span className="text-sm">{item}</span>
                  <button
                    onClick={() => handleRemove(category.key as keyof SWOTData, index)}
                    className="text-red-500 hover:text-red-700 ml-2"
                  >
                    ×
                  </button>
                </div>
              ))}
              {data[category.key as keyof SWOTData].length === 0 && (
                <p className="text-sm opacity-60 italic">Henüz öğe eklenmedi</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <button className="gradient-primary text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2">
        <Save className="w-5 h-5" />
        Analizi Kaydet
      </button>
    </div>
  )
}



