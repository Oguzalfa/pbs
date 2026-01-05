import { useState } from 'react'
import { LogIn, Building2, Lock, User } from 'lucide-react'

interface LoginProps {
  onLogin: () => void
}

export default function Login({ onLogin }: LoginProps) {
  const [userId, setUserId] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!userId || !password) {
      setError('Lütfen kullanıcı ID ve şifrenizi giriniz')
      return
    }

    // Basit doğrulama (gerçek uygulamada backend'den kontrol edilmeli)
    if (userId.length >= 3 && password.length >= 3) {
      onLogin()
    } else {
      setError('Kullanıcı ID ve şifre en az 3 karakter olmalıdır')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-600 p-4">
      <div className="w-full max-w-md">
        {/* Logo ve Başlık */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-2xl shadow-luxury mb-4">
            <Building2 className="w-12 h-12 text-primary-600" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Levent Hastanesi</h1>
          <p className="text-primary-100 text-lg">Pazarlama Bilgi Sistemi</p>
        </div>

        {/* Login Form */}
        <div className="glass rounded-3xl shadow-luxury p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Giriş Yap</h2>
            <p className="text-gray-600">Sisteme erişmek için bilgilerinizi giriniz</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Kullanıcı ID
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="Kullanıcı ID'nizi giriniz"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Şifre
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="Şifrenizi giriniz"
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full gradient-primary text-white py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2"
            >
              <LogIn className="w-5 h-5" />
              Giriş Yap
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-500">
            <p>Kurumsal İletişim ve Pazarlama Departmanı</p>
          </div>
        </div>
      </div>
    </div>
  )
}



