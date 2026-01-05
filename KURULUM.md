# Kurulum Talimatları

## Sorun Giderme

Eğer uygulama açılmıyorsa, aşağıdaki adımları takip edin:

### 1. Node.js Kurulumu Kontrolü

Önce Node.js'in yüklü olup olmadığını kontrol edin:

```bash
node --version
npm --version
```

Eğer komutlar çalışmıyorsa, Node.js'i şu adresten indirip kurun:
https://nodejs.org/

### 2. Bağımlılıkları Yükleme

Proje klasöründe terminal açın ve şu komutu çalıştırın:

```bash
npm install
```

### 3. Geliştirme Sunucusunu Başlatma

Bağımlılıklar yüklendikten sonra:

```bash
npm run dev
```

Uygulama `http://localhost:5173` adresinde açılacaktır.

### 4. Alternatif: Yarn Kullanımı

Eğer npm çalışmıyorsa, Yarn kullanabilirsiniz:

```bash
# Yarn kurulumu (eğer yoksa)
npm install -g yarn

# Bağımlılıkları yükle
yarn install

# Sunucuyu başlat
yarn dev
```

### 5. Hata Mesajları

Eğer hata alıyorsanız:

- **"npm is not recognized"**: Node.js yüklü değil
- **"Cannot find module"**: `npm install` çalıştırın
- **Port hatası**: Farklı bir port kullanın: `npm run dev -- --port 3000`

### 6. Manuel Kontrol

Aşağıdaki dosyaların mevcut olduğundan emin olun:
- ✅ package.json
- ✅ vite.config.ts
- ✅ tsconfig.json
- ✅ tailwind.config.js
- ✅ postcss.config.js
- ✅ index.html
- ✅ src/main.tsx
- ✅ src/App.tsx

## Hızlı Başlangıç

1. Terminal'i açın
2. Proje klasörüne gidin: `cd C:\Users\Oğuzhan\Desktop\pbs`
3. Bağımlılıkları yükleyin: `npm install`
4. Sunucuyu başlatın: `npm run dev`
5. Tarayıcıda `http://localhost:5173` adresini açın

## Giriş Bilgileri

- Kullanıcı ID: Herhangi bir değer (en az 3 karakter)
- Şifre: Herhangi bir değer (en az 3 karakter)

Örnek: ID: "admin", Şifre: "123"



