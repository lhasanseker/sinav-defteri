# Sınav Defteri

AÖL 2026–2027 1. dönem seçimine göre hazırlanmış telefon uyumlu çalışma uygulaması. CSV’deki 12 ders 36 krediye karşılık geliyor. Yabancı dil dersleri İngilizce.

## Açılış

1. Telefonda çalışmak için bilgisayarda **Telefonda-Ac.cmd** dosyasına çift tıkla. Açılan penceredeki **TELEFONDA AÇ** adresini telefon tarayıcısına yaz. Pencereyi ve bilgisayarı açık tut.
2. Bilgisayarda çalışmak için **Baslat.cmd** dosyasına çift tıkla. Uygulama varsayılan olarak `http://127.0.0.1:4173` adresini kullanır. İki betik de açık bir Sınav Defteri varsa onu kullanır. 4173 başka bir uygulamaya aitse Sınav Defteri boş bir port seçer ve adresi pencereye yazar.
3. Tüneli kendin açıyorsan **Baslat.cmd** penceresinde yazan yerel adrese bağla. Telefon için tünelin verdiği HTTPS adresini kullan.

Node.js ve cloudflared bu bilgisayarda kurulu. Proje için paket kurulumu gerekmez. Geçici Cloudflare adresi her açılışta değişebilir ve adresi bilen biri çalışma sayfalarını açabilir. Sunucu yalnızca `app` altındaki uygulama dosyalarını sunar. CSV ile ilerleme bilgilerin tarayıcıya sunulan dosyalar arasında yer almaz.

## Çalışma akışı

- **Plan** bölümünde 7–19 Aralık günlük akışı var. Her dersin sayfasında kitap kapsamı, konu anlatımı, kısa özet ve çalışma önerileri bulunur.
- **Tekrar kartları**nda cevabı görmeden önce kendine söyle. Verdiğin değerlendirme bir sonraki tekrar gününü belirler.
- **Testler**de ders, konu veya karma alıştırma seç. Oturum denemeleri CSV’deki ders dağılımını izler. Sayaç prova içindir. Sonuçta ders bazında puan ile doğru, yanlış ve boşlar görünür.
- **Çıkmışlar**da 20–21 Aralık 2025, 14–15 Mart 2026 ve 18–19 Temmuz 2026 kitapçıklarını ders bazında incele. Soru numaralarına dokunarak MEB PDF sayfasını açabilirsin. Konu etiketlerinde güncel, kısmi ve önceki kapsam işaretleri var.
- **Kaynaklar**dan ilerlemeni indir. Telefon değişirse veya geçici tünel yeni adres verirse yeni tarayıcı adresinde yedek dosyanı yükle. Kitap ve kitapçık bağlantıları için internet gerekir.

Yazılı sınav 20 Aralık 2026 Pazar günü 10.00 ve 14.00 oturumlarında. Giriş belgesi 15 Aralık’tan itibaren AÖL sisteminde açılır. [MEB sınav duyurusu](https://aol.meb.gov.tr/www/onemli-duyuru/icerik/497/tr)
