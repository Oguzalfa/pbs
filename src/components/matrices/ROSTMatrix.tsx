import { useState } from 'react'
import { Save } from 'lucide-react'

export default function ROSTMatrix() {
  const [data, setData] = useState({
    competition: '',
    organization: '',
    strategy: '',
    technology: '',
  })

  const elements = [
    {
      key: 'competition',
      title: 'Rekabet (Competition)',
      description: 'Piyasa durumu, rakipler, rekabet avantajları',
      color: 'bg-red-50 border-red-300',
    },
    {
      key: 'organization',
      title: 'Örgüt (Organization)',
      description: 'İç yapı, kültür, yetenekler, kaynaklar',
      color: 'bg-blue-50 border-blue-300',
    },
    {
      key: 'strategy',
      title: 'Strateji (Strategy)',
      description: 'Hedefler, planlar, yaklaşımlar, odak noktaları',
      color: 'bg-green-50 border-green-300',
    },
    {
      key: 'technology',
      title: 'Teknoloji (Technology)',
      description: 'Dijital araçlar, sistemler, inovasyon',
      color: 'bg-purple-50 border-purple-300',
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">ROST Analizi</h2>
        <p className="text-gray-600">
          Rekabet, Örgüt, Strateji ve Teknoloji boyutlarında kapsamlı analiz yapın
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {elements.map((element) => (
          <div
            key={element.key}
            className={`${element.color} border-2 rounded-xl p-6`}
          >
            <h3 className="font-bold text-lg mb-2">{element.title}</h3>
            <p className="text-sm text-gray-600 mb-4">{element.description}</p>
            <textarea
              value={data[element.key as keyof typeof data]}
              onChange={(e) =>
                setData({ ...data, [element.key]: e.target.value })
              }
              placeholder="Analiz sonuçlarınızı buraya yazın..."
              className="w-full h-48 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white"
            />
          </div>
        ))}
      </div>

      <div className="bg-gray-50 rounded-xl p-4">
        <h4 className="font-semibold text-gray-800 mb-2">ROST Analizi Kapsamı:</h4>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
          <li><strong>Rekabet:</strong> Pazar payı, rakip analizi, rekabet avantajları, tehditler</li>
          <li><strong>Örgüt:</strong> Organizasyon yapısı, kültür, insan kaynakları, yetenekler</li>
          <li><strong>Strateji:</strong> Uzun vadeli hedefler, stratejik planlar, odak alanları</li>
          <li><strong>Teknoloji:</strong> Dijital dönüşüm, sistemler, inovasyon, teknoloji yatırımları</li>
        </ul>
      </div>

      <button className="gradient-primary text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2">
        <Save className="w-5 h-5" />
        Analizi Kaydet
      </button>
    </div>
  )
}



