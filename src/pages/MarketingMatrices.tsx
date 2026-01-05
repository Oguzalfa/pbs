import { useState } from 'react'
import { Grid3x3, TrendingUp, Target, Zap, BarChart3, PieChart } from 'lucide-react'
import SWOTMatrix from '../components/matrices/SWOTMatrix'
import AnsoffMatrix from '../components/matrices/AnsoffMatrix'
import BCGMatrix from '../components/matrices/BCGMatrix'
import PorterMatrix from '../components/matrices/PorterMatrix'
import FourPMatrix from '../components/matrices/FourPMatrix'
import ROSTMatrix from '../components/matrices/ROSTMatrix'

const matrices = [
  { id: 'swot', name: 'SWOT Analizi', icon: Grid3x3, description: 'Güçlü yönler, zayıf yönler, fırsatlar ve tehditler' },
  { id: 'ansoff', name: 'Ansoff Matrisi', icon: Target, description: 'Pazar ve ürün geliştirme stratejileri' },
  { id: 'bcg', name: 'BCG Matrisi', icon: BarChart3, description: 'Ürün portföy analizi' },
  { id: 'porter', name: "Porter'ın Beş Kuvvet", icon: Zap, description: 'Rekabetçi güç analizi' },
  { id: '4p', name: 'Pazarlama Karması (4P)', icon: PieChart, description: 'Ürün, Fiyat, Yer, Tutundurma' },
  { id: 'rost', name: 'ROST Analizi', icon: TrendingUp, description: 'Rekabet, Örgüt, Strateji, Teknoloji' },
]

export default function MarketingMatrices() {
  const [selectedMatrix, setSelectedMatrix] = useState<string | null>(null)

  const renderMatrix = () => {
    switch (selectedMatrix) {
      case 'swot':
        return <SWOTMatrix />
      case 'ansoff':
        return <AnsoffMatrix />
      case 'bcg':
        return <BCGMatrix />
      case 'porter':
        return <PorterMatrix />
      case '4p':
        return <FourPMatrix />
      case 'rost':
        return <ROSTMatrix />
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Pazarlama Matrisleri</h1>
        <p className="text-gray-600 mt-1">Modern pazarlama teorileri ve analiz araçları</p>
      </div>

      {!selectedMatrix ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matrices.map((matrix) => {
            const Icon = matrix.icon
            return (
              <button
                key={matrix.id}
                onClick={() => setSelectedMatrix(matrix.id)}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all text-left group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">{matrix.name}</h3>
                    <p className="text-sm text-gray-600">{matrix.description}</p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      ) : (
        <div>
          <button
            onClick={() => setSelectedMatrix(null)}
            className="mb-4 text-primary-600 hover:text-primary-700 font-medium flex items-center gap-2"
          >
            ← Geri Dön
          </button>
          <div className="bg-white rounded-2xl shadow-lg p-6">
            {renderMatrix()}
          </div>
        </div>
      )}
    </div>
  )
}



