# 🚀 Git Kurulumu ve İlk Yedekleme Adımları

## Adım 1: Git Kurulumu

### Windows için:
1. https://git-scm.com/download/win adresine gidin
2. İndirilen `.exe` dosyasını çalıştırın
3. Kurulum sırasında:
   - ✅ "Git from the command line and also from 3rd-party software" seçeneğini seçin
   - ✅ Varsayılan ayarları kullanın (Next, Next, Install)
4. Kurulum tamamlandıktan sonra bilgisayarı yeniden başlatın

### Kurulumu Kontrol Etme:
PowerShell veya Command Prompt'ta şu komutu çalıştırın:
```bash
git --version
```
Eğer bir versiyon numarası görürseniz (örn: `git version 2.42.0`), kurulum başarılıdır! ✅

---

## Adım 2: Git Yapılandırması (İlk Kez Kullanıyorsanız)

Terminal'de şu komutları çalıştırın (kendi bilgilerinizle değiştirin):

```bash
git config --global user.name "Oğuzhan"
git config --global user.email "your-email@example.com"
```

---

## Adım 3: GitHub Hesabı Oluşturma

1. https://github.com adresine gidin
2. "Sign up" butonuna tıklayın
3. Kullanıcı adı, e-posta ve şifre ile hesap oluşturun
4. E-posta doğrulamasını yapın

---

## Adım 4: GitHub'da Yeni Repository Oluşturma

1. GitHub'da sağ üstteki **"+"** butonuna tıklayın → **"New repository"**
2. Repository adı: `pbs` (veya istediğiniz bir isim)
3. **"Private"** seçeneğini seçin (kodlarınız gizli kalır)
4. **"Initialize this repository with a README"** seçeneğini **İŞARETLEMEYİN**
5. **"Create repository"** butonuna tıklayın

---

## Adım 5: Projeyi Git ile Başlatma ve GitHub'a Yükleme

Proje klasörünüzde (PowerShell veya Command Prompt'ta) şu komutları sırayla çalıştırın:

```bash
# 1. Proje klasörüne gidin
cd "C:\Users\Oğuzhan\Desktop\pbs"

# 2. Git repository başlatın
git init

# 3. Tüm dosyaları ekleyin
git add .

# 4. İlk commit yapın
git commit -m "İlk yedekleme - Proje başlangıcı"

# 5. GitHub repository'nizi ekleyin
# (YOUR_USERNAME ve YOUR_REPO_NAME'i kendi bilgilerinizle değiştirin)
git remote add origin https://github.com/Oguzalfa/YOUR_REPO_NAME.git

# 6. Ana branch'i ayarlayın
git branch -M main

# 7. GitHub'a yükleyin
git push -u origin main
```

**Not:** 7. adımda GitHub kullanıcı adı ve şifreniz istenecek. 
- Eğer 2FA (iki faktörlü doğrulama) açıksa, Personal Access Token kullanmanız gerekebilir.
- Token oluşturmak için: GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token

---

## Adım 6: Düzenli Yedekleme (Her Değişiklikten Sonra)

Her önemli değişiklikten sonra şu komutları çalıştırın:

```bash
# Değişiklikleri ekle
git add .

# Commit yap (açıklayıcı bir mesaj yazın)
git commit -m "Dashboard veri yükleme hatası düzeltildi"

# GitHub'a yükle
git push
```

---

## 🎯 Hızlı Komutlar

### Durumu kontrol etme:
```bash
git status
```

### Değişiklik geçmişini görme:
```bash
git log
```

### Belirli bir dosyayı geri alma:
```bash
git checkout -- dosya-adi.html
```

### Son commit'i geri alma:
```bash
git reset --soft HEAD~1
```

---

## 🆘 Sorun Giderme

### "git: command not found" hatası:
- Git'in kurulu olduğundan emin olun
- Bilgisayarı yeniden başlatın
- PATH değişkenini kontrol edin

### "Permission denied" hatası:
- GitHub kullanıcı adı ve şifrenizi kontrol edin
- Personal Access Token kullanmayı deneyin

### "Repository not found" hatası:
- Repository adını ve kullanıcı adını kontrol edin
- Repository'nin private olup olmadığını kontrol edin

---

## 📚 Daha Fazla Bilgi

- Git Resmi Dokümantasyon: https://git-scm.com/doc
- GitHub Guides: https://guides.github.com
- Git Türkçe Eğitim: https://www.git-tower.com/learn/git/ebook/tr

---

**Hazırlayan:** AI Assistant  
**Tarih:** 2024-01-15


