import { useState } from 'react'
import { Save } from 'lucide-react'

export default function FourPMatrix() {
  const [data, setData] = useState({
    product: '',
    price: '',
    place: '',
    promotion: '',
  })

  const elements = [
    {
      key: 'product',
      title: 'Ürün (Product)',
      description: 'Hizmetleriniz, özellikler, kalite, marka',
      color: 'bg-blue-50 border-blue-300',
      questions: [
        'Hangi hizmetleri sunuyoruz?',
        'Hizmetlerimizin öne çıkan özellikleri neler?',
        'Kalite standartlarımız nedir?',
        'Marka konumlandırmamız nasıl?',
      ],
    },
    {
      key: 'price',
      title: 'Fiyat (Price)',
      description: 'Fiyatlandırma stratejisi, ödeme seçenekleri',
      color: 'bg-green-50 border-green-300',
      questions: [
        'Fiyatlandırma stratejimiz nedir?',
        'Rekabetçi fiyatlandırma nasıl?',
        'Ödeme seçenekleri neler?',
        'İndirim ve kampanya politikaları?',
      ],
    },
    {
      key: 'place',
      title: 'Yer (Place)',
      description: 'Dağıtım kanalları, lokasyon, erişilebilirlik',
      color: 'bg-yellow-50 border-yellow-300',
      questions: [
        'Hizmetlerimiz nerede sunuluyor?',
        'Hangi kanalları kullanıyoruz?',
        'Erişilebilirlik nasıl sağlanıyor?',
        'Lokasyon avantajlarımız neler?',
      ],
    },
    {
      key: 'promotion',
      title: 'Tutundurma (Promotion)',
      description: 'Reklam, halkla ilişkiler, satış promosyonları',
      color: 'bg-purple-50 border-purple-300',
      questions: [
        'Hangi reklam kanallarını kullanıyoruz?',
        'Halkla ilişkiler faaliyetlerimiz?',
        'Sosyal medya stratejimiz?',
        'Etkinlik ve sponsorluklar?',
      ],
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Pazarlama Karması (4P)</h2>
        <p className="text-gray-600">
          Ürün, Fiyat, Yer ve Tutundurma stratejilerinizi detaylandırın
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
            
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Düşünme Soruları:</h4>
              <ul className="list-disc list-inside space-y-1 text-xs text-gray-600">
                {element.questions.map((q, idx) => (
                  <li key={idx}>{q}</li>
                ))}
              </ul>
            </div>

            <textarea
              value={data[element.key as keyof typeof data]}
              onChange={(e) =>
                setData({ ...data, [element.key]: e.target.value })
              }
              placeholder="Stratejinizi detaylı olarak yazın..."
              className="w-full h-40 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white"
            />
          </div>
        ))}
      </div>

      <div className="bg-gray-50 rounded-xl p-4">
        <h4 className="font-semibold text-gray-800 mb-2">4P Stratejisi Önerileri:</h4>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
          <li>4P elementlerinin birbiriyle uyumlu olması gerekir</li>
          <li>Hedef kitle ihtiyaçlarına göre karmayı özelleştirin</li>
          <li>Rekabet analizi yaparak farklılaşma sağlayın</li>
          <li>Düzenli olarak karmayı gözden geçirin ve güncelleyin</li>
        </ul>
      </div>

      <button className="gradient-primary text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2">
        <Save className="w-5 h-5" />
        Analizi Kaydet
      </button>
    </div>
  )
}



