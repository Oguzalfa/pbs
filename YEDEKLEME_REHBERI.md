# 📦 Kod Yedekleme ve Koruma Rehberi

Bu rehber, projenizin kodlarını kaybetmeye karşı korumak için çeşitli yöntemler sunar.

## 🎯 Önerilen Yöntemler (Öncelik Sırasına Göre)

### 1. ✅ Git + GitHub/GitLab (EN ÖNERİLEN)

**Avantajları:**
- Tüm değişiklik geçmişi saklanır
- Kodlarınız bulutta güvende olur
- Birden fazla cihazda çalışabilirsiniz
- Ekip çalışması için idealdir
- Ücretsizdir

**Kurulum Adımları:**

#### Adım 1: Git Kurulumu
1. https://git-scm.com/download/win adresinden Git'i indirin
2. Kurulum sırasında varsayılan ayarları kullanın
3. Kurulumdan sonra bilgisayarı yeniden başlatın

#### Adım 2: GitHub Hesabı Oluşturma
1. https://github.com adresine gidin
2. Ücretsiz hesap oluşturun

#### Adım 3: Projeyi Git ile Başlatma
Terminal'de (PowerShell veya Command Prompt) şu komutları çalıştırın:

```bash
# Proje klasörüne gidin
cd "C:\Users\Oğuzhan\Desktop\pbs"

# Git repository başlatın
git init

# Tüm dosyaları ekleyin
git add .

# İlk commit yapın
git commit -m "İlk yedekleme - Proje başlangıcı"

# GitHub'da yeni bir repository oluşturun (github.com üzerinden)
# Sonra şu komutları çalıştırın (YOUR_USERNAME ve YOUR_REPO_NAME'i değiştirin):
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

#### Adım 4: Düzenli Yedekleme
Her değişiklikten sonra:

```bash
git add .
git commit -m "Değişiklik açıklaması"
git push
```

---

### 2. 📁 Manuel Yedekleme (Hızlı Çözüm)

**Yöntem A: Klasör Kopyalama**
- Proje klasörünün tamamını başka bir yere kopyalayın
- Örnek: `C:\Yedekler\pbs_backup_2024-01-15`
- Düzenli olarak (haftada bir) yeni kopya oluşturun

**Yöntem B: ZIP Arşivleme**
- Proje klasörüne sağ tıklayın → "Sıkıştır" veya "Send to → Compressed folder"
- Tarihli isim verin: `pbs_backup_2024-01-15.zip`
- Güvenli bir yere kaydedin (USB, harici disk, bulut)

---

### 3. ☁️ Bulut Depolama (OneDrive, Google Drive, Dropbox)

**Avantajları:**
- Otomatik senkronizasyon
- Kolay erişim
- Ücretsiz planlar mevcut

**Kurulum:**
1. OneDrive/Google Drive/Dropbox'ı kurun
2. Proje klasörünü bulut klasörüne taşıyın veya kopyalayın
3. Otomatik yedekleme başlar

**⚠️ Dikkat:** Büyük dosyalar için yavaş olabilir. Git ile birlikte kullanılması önerilir.

---

### 4. 🔄 Otomatik Yedekleme Scripti (Gelişmiş)

PowerShell scripti ile otomatik yedekleme yapabilirsiniz. `backup.ps1` dosyası oluşturulacak.

---

## 🚨 Acil Durum İçin Hızlı Yedekleme

Şimdi hemen yedek almak istiyorsanız:

1. **ZIP Oluştur:**
   - `pbs` klasörüne sağ tıklayın
   - "Sıkıştır" seçeneğini seçin
   - `pbs_backup_$(Get-Date -Format 'yyyy-MM-dd').zip` şeklinde isimlendirin
   - USB veya başka bir yere kopyalayın

2. **GitHub'a Yükle:**
   - GitHub'da yeni repository oluşturun
   - Dosyaları web arayüzünden yükleyin (Upload files)

---

## 📋 Yedekleme Kontrol Listesi

- [ ] Git kurulu mu?
- [ ] GitHub hesabı var mı?
- [ ] Proje Git ile başlatıldı mı?
- [ ] İlk commit yapıldı mı?
- [ ] GitHub'a push edildi mi?
- [ ] Manuel yedek (ZIP) alındı mı?
- [ ] Bulut depolama ayarlandı mı?

---

## 💡 İpuçları

1. **Düzenli Yedekleme:** Her önemli değişiklikten sonra commit yapın
2. **Açıklayıcı Commit Mesajları:** "bug fix" yerine "Dashboard veri yükleme hatası düzeltildi" gibi
3. **Branch Kullanımı:** Büyük değişiklikler için yeni branch oluşturun
4. **Remote Backup:** Sadece yerel değil, mutlaka bulutta da yedek tutun
5. **Test Yedekleme:** Yedeklerinizi düzenli olarak geri yükleyerek test edin

---

## 🆘 Kodlar Silinirse Ne Yapmalı?

1. **Git Kullanıyorsanız:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   ```

2. **Manuel Yedek Varsa:**
   - ZIP dosyasını açın
   - Dosyaları orijinal konuma kopyalayın

3. **Bulut Depolama Kullanıyorsanız:**
   - Bulut klasöründen dosyaları geri indirin

---

## 📞 Yardım

Git kurulumu veya kullanımı ile ilgili sorun yaşarsanız:
- Git dokümantasyonu: https://git-scm.com/doc
- GitHub Guides: https://guides.github.com
- Git Türkçe kaynak: https://www.git-tower.com/learn/git/ebook/tr

---

**Son Güncelleme:** 2024-01-15
**Hazırlayan:** AI Assistant


