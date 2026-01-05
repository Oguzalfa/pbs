import { useState } from 'react'
import { Save, Plus, Trash2 } from 'lucide-react'

interface Product {
  id: string
  name: string
  marketShare: number
  growthRate: number
}

export default function BCGMatrix() {
  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: 'Kardiyoloji', marketShare: 25, growthRate: 15 },
    { id: '2', name: 'Onkoloji', marketShare: 15, growthRate: 25 },
    { id: '3', name: 'Ortopedi', marketShare: 30, growthRate: 5 },
    { id: '4', name: 'Dermatoloji', marketShare: 8, growthRate: 8 },
  ])
  const [newProduct, setNewProduct] = useState({ name: '', marketShare: 0, growthRate: 0 })

  const getQuadrant = (product: Product) => {
    if (product.marketShare >= 20 && product.growthRate >= 10) return 'star'
    if (product.marketShare >= 20 && product.growthRate < 10) return 'cashCow'
    if (product.marketShare < 20 && product.growthRate >= 10) return 'questionMark'
    return 'dog'
  }

  const quadrants = {
    star: { label: 'Yıldız', color: 'bg-yellow-100 border-yellow-400', position: 'top-right' },
    cashCow: { label: 'Nakit İneği', color: 'bg-green-100 border-green-400', position: 'bottom-right' },
    questionMark: { label: 'Soru İşareti', color: 'bg-blue-100 border-blue-400', position: 'top-left' },
    dog: { label: 'Köpek', color: 'bg-red-100 border-red-400', position: 'bottom-left' },
  }

  const handleAdd = () => {
    if (newProduct.name.trim()) {
      setProducts([
        ...products,
        { ...newProduct, id: Date.now().toString() },
      ])
      setNewProduct({ name: '', marketShare: 0, growthRate: 0 })
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">BCG Matrisi</h2>
        <p className="text-gray-600">
          Ürün portföyünüzü pazar payı ve büyüme oranına göre analiz edin
        </p>
      </div>

      {/* Add Product */}
      <div className="bg-gray-50 rounded-xl p-4">
        <div className="grid grid-cols-4 gap-4">
          <input
            type="text"
            value={newProduct.name}
            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            placeholder="Ürün/Hizmet Adı"
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          />
          <input
            type="number"
            value={newProduct.marketShare}
            onChange={(e) => setNewProduct({ ...newProduct, marketShare: parseFloat(e.target.value) || 0 })}
            placeholder="Pazar Payı (%)"
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          />
          <input
            type="number"
            value={newProduct.growthRate}
            onChange={(e) => setNewProduct({ ...newProduct, growthRate: parseFloat(e.target.value) || 0 })}
            placeholder="Büyüme Oranı (%)"
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          />
          <button
            onClick={handleAdd}
            className="gradient-primary text-white px-6 py-2 rounded-lg font-semibold flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Ekle
          </button>
        </div>
      </div>

      {/* Matrix Grid */}
      <div className="grid grid-cols-2 gap-4 min-h-[500px]">
        {Object.entries(quadrants).map(([key, quadrant]) => {
          const quadrantProducts = products.filter((p) => getQuadrant(p) === key)
          return (
            <div
              key={key}
              className={`${quadrant.color} border-2 rounded-xl p-4`}
            >
              <h3 className="font-bold text-lg mb-4">{quadrant.label}</h3>
              <div className="space-y-2">
                {quadrantProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white/80 rounded-lg p-3 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-medium text-sm">{product.name}</p>
                      <p className="text-xs text-gray-600">
                        Pazar: {product.marketShare}% | Büyüme: {product.growthRate}%
                      </p>
                    </div>
                    <button
                      onClick={() => setProducts(products.filter((p) => p.id !== product.id))}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                {quadrantProducts.length === 0 && (
                  <p className="text-sm opacity-60 italic">Bu bölgede ürün yok</p>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="bg-gray-50 rounded-xl p-4">
        <h4 className="font-semibold text-gray-800 mb-2">Açıklamalar:</h4>
        <ul className="grid grid-cols-2 gap-2 text-sm text-gray-600">
          <li><strong>Yıldız:</strong> Yüksek pazar payı ve büyüme - Yatırım yapın</li>
          <li><strong>Nakit İneği:</strong> Yüksek pazar payı, düşük büyüme - Nakit üretin</li>
          <li><strong>Soru İşareti:</strong> Düşük pazar payı, yüksek büyüme - Değerlendirin</li>
          <li><strong>Köpek:</strong> Düşük pazar payı ve büyüme - Çıkarın veya yenileyin</li>
        </ul>
      </div>

      <button className="gradient-primary text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2">
        <Save className="w-5 h-5" />
        Analizi Kaydet
      </button>
    </div>
  )
}



