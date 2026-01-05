import { useState } from 'react'
import { Save } from 'lucide-react'

export default function AnsoffMatrix() {
  const [data, setData] = useState({
    marketPenetration: '',
    productDevelopment: '',
    marketDevelopment: '',
    diversification: '',
  })

  const quadrants = [
    {
      key: 'marketPenetration',
      title: 'Pazar Nüfuzu',
      description: 'Mevcut ürünler, mevcut pazarlar',
      color: 'bg-blue-50 border-blue-300',
      position: 'top-left',
    },
    {
      key: 'productDevelopment',
      title: 'Ürün Geliştirme',
      description: 'Yeni ürünler, mevcut pazarlar',
      color: 'bg-green-50 border-green-300',
      position: 'top-right',
    },
    {
      key: 'marketDevelopment',
      title: 'Pazar Geliştirme',
      description: 'Mevcut ürünler, yeni pazarlar',
      color: 'bg-yellow-50 border-yellow-300',
      position: 'bottom-left',
    },
    {
      key: 'diversification',
      title: 'Çeşitlendirme',
      description: 'Yeni ürünler, yeni pazarlar',
      color: 'bg-red-50 border-red-300',
      position: 'bottom-right',
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Ansoff Matrisi</h2>
        <p className="text-gray-600">
          Büyüme stratejilerinizi belirlemek için pazar ve ürün kombinasyonlarını değerlendirin
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {quadrants.map((quadrant) => (
          <div
            key={quadrant.key}
            className={`${quadrant.color} border-2 rounded-xl p-6 min-h-[250px]`}
          >
            <h3 className="font-bold text-lg mb-2">{quadrant.title}</h3>
            <p className="text-sm text-gray-600 mb-4">{quadrant.description}</p>
            <textarea
              value={data[quadrant.key as keyof typeof data]}
              onChange={(e) =>
                setData({ ...data, [quadrant.key]: e.target.value })
              }
              placeholder="Stratejilerinizi buraya yazın..."
              className="w-full h-32 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white"
            />
          </div>
        ))}
      </div>

      <div className="bg-gray-50 rounded-xl p-4">
        <h4 className="font-semibold text-gray-800 mb-2">Aksiyon Önerileri:</h4>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
          <li>Pazar Nüfuzu: Mevcut müşterilere daha fazla satış yapın</li>
          <li>Ürün Geliştirme: Yeni hizmetler ve tedaviler sunun</li>
          <li>Pazar Geliştirme: Yeni bölgeler ve hedef kitlelere ulaşın</li>
          <li>Çeşitlendirme: Yeni iş alanları ve hizmet kategorileri keşfedin</li>
        </ul>
      </div>

      <button className="gradient-primary text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2">
        <Save className="w-5 h-5" />
        Analizi Kaydet
      </button>
    </div>
  )
}



