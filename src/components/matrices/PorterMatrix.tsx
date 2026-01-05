import { useState } from 'react'
import { Save } from 'lucide-react'

export default function PorterMatrix() {
  const [data, setData] = useState({
    rivalry: '',
    suppliers: '',
    buyers: '',
    substitutes: '',
    newEntrants: '',
  })

  const forces = [
    {
      key: 'rivalry',
      title: 'Rekabet Yoğunluğu',
      description: 'Sektördeki mevcut rakipler',
      color: 'bg-red-50 border-red-300',
    },
    {
      key: 'suppliers',
      title: 'Tedarikçi Gücü',
      description: 'Tedarikçilerin pazarlık gücü',
      color: 'bg-orange-50 border-orange-300',
    },
    {
      key: 'buyers',
      title: 'Alıcı Gücü',
      description: 'Müşterilerin pazarlık gücü',
      color: 'bg-blue-50 border-blue-300',
    },
    {
      key: 'substitutes',
      title: 'İkame Ürün Tehdidi',
      description: 'Alternatif çözümler',
      color: 'bg-yellow-50 border-yellow-300',
    },
    {
      key: 'newEntrants',
      title: 'Yeni Girenler Tehdidi',
      description: 'Sektöre giriş engelleri',
      color: 'bg-green-50 border-green-300',
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Porter'ın Beş Kuvvet Analizi</h2>
        <p className="text-gray-600">
          Sektörünüzdeki rekabetçi güçleri analiz edin ve stratejik konumunuzu belirleyin
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {forces.map((force) => (
          <div
            key={force.key}
            className={`${force.color} border-2 rounded-xl p-6`}
          >
            <h3 className="font-bold text-lg mb-2">{force.title}</h3>
            <p className="text-sm text-gray-600 mb-4">{force.description}</p>
            <textarea
              value={data[force.key as keyof typeof data]}
              onChange={(e) =>
                setData({ ...data, [force.key]: e.target.value })
              }
              placeholder="Analiz sonuçlarınızı buraya yazın..."
              className="w-full h-32 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white"
            />
          </div>
        ))}
      </div>

      <div className="bg-gray-50 rounded-xl p-4">
        <h4 className="font-semibold text-gray-800 mb-2">Değerlendirme Kriterleri:</h4>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
          <li><strong>Rekabet Yoğunluğu:</strong> Rakiplerin sayısı, ürün farklılaşması, fiyat rekabeti</li>
          <li><strong>Tedarikçi Gücü:</strong> Tedarikçi sayısı, alternatifler, önem derecesi</li>
          <li><strong>Alıcı Gücü:</strong> Müşteri sayısı, bilgi düzeyi, alternatif seçenekler</li>
          <li><strong>İkame Tehdidi:</strong> Alternatif çözümler, fiyat performans, geçiş maliyeti</li>
          <li><strong>Yeni Girenler:</strong> Giriş engelleri, sermaye gereksinimi, düzenlemeler</li>
        </ul>
      </div>

      <button className="gradient-primary text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2">
        <Save className="w-5 h-5" />
        Analizi Kaydet
      </button>
    </div>
  )
}



