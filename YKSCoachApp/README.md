# YKS Koç - AI Destekli Soru Çözüm ve Takip Uygulaması

YKS Koç, YKS, TYT, AYT sınavlarına hazırlanan öğrenciler için geliştirilmiş kapsamlı bir çalışma asistanı uygulamasıdır. Yapay zeka destekli soru çözümü, kişiselleştirilmiş çalışma planları, Pomodoro zamanlayıcısı ve daha birçok özellik sunar.

## 🚀 Özellikler

### 📱 Ana Özellikler

- **AI Destekli Soru Çözümü**: Kamera ile soru fotoğrafı çekin, anında çözüm alın
- **Kişiselleştirilmiş Çalışma Planı**: Konu takibi ve ilerleme analizi
- **Pomodoro Zamanlayıcısı**: Odaklanma teknikleri ile verimli çalışma
- **Sınav Analizi**: Detaylı performans raporları ve öneriler
- **Kütüphane Bulucu**: Yakındaki çalışma alanlarını keşfedin

### 🎯 Çalışma Araçları

- **Konu Takibi**: Ders bazında ilerleme takibi
- **Deneme Sınavı Analizi**: Güçlü ve zayıf yönlerinizi keşfedin
- **Günlük Hedefler**: Motivasyonu koruyan hedef sistemi
- **Başarı Rozetleri**: Oyunlaştırılmış öğrenme deneyimi

### 📊 İstatistikler ve Raporlar

- **Detaylı İstatistikler**: Çalışma süresi, çözülen soru sayısı
- **Performans Grafikleri**: Görsel ilerleme takibi
- **Konu Bazlı Analiz**: Hangi konularda güçlü/zayıf olduğunuzu görün
- **Zaman Yönetimi**: Çalışma alışkanlıklarınızı analiz edin

## 🛠️ Teknolojiler

- **React Native** - Cross-platform mobil uygulama geliştirme
- **Expo** - Hızlı geliştirme ve kolay dağıtım
- **TypeScript** - Tip güvenli kod yazımı
- **React Navigation** - Navigasyon yönetimi
- **React Native Paper** - Material Design UI bileşenleri
- **Expo Camera** - Kamera entegrasyonu
- **Expo Location** - Konum servisleri
- **Expo Haptics** - Dokunsal geri bildirim

## 📱 Ekran Görüntüleri

### Ana Sayfa

- Kullanıcı istatistikleri ve ilerleme durumu
- Hızlı erişim kartları
- Son aktiviteler
- Günlük hedefler

### Soru Çözüm

- Kamera ile soru fotoğrafı çekme
- AI destekli anında çözüm
- Adım adım açıklamalar
- Benzer soru önerileri

### Çalışma Planı

- Ders bazında konu takibi
- İlerleme çubukları
- Günlük ve haftalık planlar
- Konu tamamlama sistemi

### Pomodoro

- Özelleştirilebilir zamanlayıcı
- Çalışma ve mola modları
- İstatistik takibi
- Otomatik mod geçişleri

## 🚀 Kurulum

### Gereksinimler

- Node.js (v16 veya üzeri)
- npm veya yarn
- Expo CLI
- iOS Simulator veya Android Emulator

### Adımlar

1. **Projeyi klonlayın**

```bash
git clone <repository-url>
cd YKSCoachApp
```

2. **Bağımlılıkları yükleyin**

```bash
npm install
```

3. **Uygulamayı başlatın**

```bash
npm start
```

4. **Platform seçin**

- iOS için: `npm run ios`
- Android için: `npm run android`
- Web için: `npm run web`

## 📁 Proje Yapısı

```
YKSCoachApp/
├── src/
│   ├── components/          # Yeniden kullanılabilir bileşenler
│   ├── screens/            # Ekran bileşenleri
│   │   ├── HomeScreen.tsx
│   │   ├── QuestionSolverScreen.tsx
│   │   ├── StudyPlanScreen.tsx
│   │   ├── PomodoroScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   ├── ExamAnalysisScreen.tsx
│   │   └── LibraryFinderScreen.tsx
│   ├── navigation/         # Navigasyon yapısı
│   │   └── AppNavigator.tsx
│   ├── services/           # API servisleri
│   ├── utils/              # Yardımcı fonksiyonlar
│   │   └── theme.ts
│   ├── types/              # TypeScript tip tanımları
│   └── assets/             # Resimler ve diğer kaynaklar
├── App.tsx                 # Ana uygulama bileşeni
├── package.json
└── README.md
```

## 🎨 Tema ve Tasarım

Uygulama, eğitim odaklı modern bir tasarım kullanır:

- **Ana Renk**: Mavi (#2563EB) - Eğitim ve güven
- **İkincil Renk**: Mor (#7C3AED) - Yaratıcılık
- **Üçüncül Renk**: Yeşil (#059669) - Başarı ve ilerleme
- **Material Design 3** prensipleri
- **Responsive tasarım** tüm ekran boyutları için

## 🔧 Özelleştirme

### Tema Değişiklikleri

`src/utils/theme.ts` dosyasından renk şemasını özelleştirebilirsiniz.

### Yeni Özellik Ekleme

1. İlgili ekranı `src/screens/` klasörüne ekleyin
2. Navigasyon yapısını `src/navigation/AppNavigator.tsx`'te güncelleyin
3. Gerekli bağımlılıkları `package.json`'a ekleyin

## 📊 Performans

- **Hızlı yükleme süreleri**
- **Optimize edilmiş görüntü işleme**
- **Verimli bellek kullanımı**
- **Smooth animasyonlar**

## 🔒 Güvenlik

- **Kullanıcı verileri yerel olarak saklanır**
- **Kamera izinleri güvenli şekilde yönetilir**
- **Konum verileri şifrelenir**
- **API çağrıları güvenli protokoller kullanır**

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add some AmazingFeature'`)
4. Branch'inizi push edin (`git push origin feature/AmazingFeature`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Detaylar için `LICENSE` dosyasına bakın.

## 📞 İletişim

- **Geliştirici**: YKS Koç Team
- **Email**: support@ykscoach.com
- **Website**: https://ykscoach.com

## 🙏 Teşekkürler

- [React Native](https://reactnative.dev/) ekibine
- [Expo](https://expo.dev/) ekibine
- [React Navigation](https://reactnavigation.org/) ekibine
- [React Native Paper](https://callstack.github.io/react-native-paper/) ekibine

---

**YKS Koç** ile hedeflerinize ulaşın! 🎯📚
