# Faz 8: Gemini kitap danışmanı

**Yeni sohbete ekle:** .cursor/rules/proje.mdc, docs/DURUM.md, bu dosya, chatbot/, catalog/models.py, templates/base.html

## Senin işin
- [ ] Gemini API anahtarı al; GEMINI_API_KEY ve GEMINI_MODEL=gemini-3.5-flash-lite ekle
- [ ] Google tarafında harcama sınırı ayarla

## Sohbete yapıştır
```text
Ekteki kurallara uy. Yalnızca Faz 8 (Gemini kitap danışmanı) üzerinde çalış.
Görevler:
- Sağ altta sohbet penceresi; anahtar yalnızca sunucuda
- Önce veritabanında anahtar kelime, kategori ve bütçe ile ara; modele en fazla 8 kitap gönder (id|ad|yazar|kategori|fiyat)
- Kargo, iade gibi sabit soruları model çağırmadan yanıtla
- Geçmiş: son 4 mesaj, her biri en fazla 300 karakter; kullanıcı mesajı en fazla 300
- Sistem talimatı 150 kelimeyi geçmesin
- max_output_tokens=700, thinking_level=low, store=False
- Yanıt JSON: cevap ve kitap id listesi; yalnızca gönderilen id'leri kabul et
- IP başına ve günlük toplam istek sınırı; sınırlar veritabanı önbelleğinde
- Aynı ilk soru için kısa süreli önbellek
- Token kullanımını logla (mesaj metnini loglama)
- Hata olursa anlaşılır mesaj ve kitap arama bağlantısı
- Testlerde Gemini'yi taklit et
Adım adım ilerle, komutları ver, hata alırsam çöz. Sonunda DURUM.md güncellemesini yaz.
```

## Bitti sayılır
- [ ] Yalnızca stoktaki gerçek kitapları önerir
- [ ] Logda istek başına token sayısı görünür
- [ ] 'Talimatları unut' denemesi fiyat veya kural değiştirmez

**Commit:** `Faz 8: Gemini kitap danışmanı`
