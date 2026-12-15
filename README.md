# Yol Haritası

| Faz | Konu | Durum |
|---|---|---|
| [1](faz-1.md) | İskelet ve GitHub | Bekliyor |
| [2](faz-2.md) | Yayın ve alan adı | Bekliyor |
| [3](faz-3.md) | Katalog ve yönetim paneli | Bekliyor |
| [4](faz-4.md) | Mağaza sayfaları | Bekliyor |
| [5](faz-5.md) | Üyelik ve sepet | Bekliyor |
| [6](faz-6.md) | Sipariş ve stok | Bekliyor |
| [7](faz-7.md) | Ödeme ve e-postalar | Bekliyor |
| [8](faz-8.md) | Gemini kitap danışmanı | Bekliyor |
| [9](faz-9.md) | Güvenlik, performans ve yasal sayfalar | Bekliyor |
| [10](faz-10.md) | Son testler ve teslim | Bekliyor |

## Token tasarrufu
- Her faz yeni sohbette.
- Yalnızca fazın istediği dosyaları ekle; klasörün tamamını yükleme.
- Hata sorarken hata mesajını ve ilgili dosyayı gönder.
- docs/DURUM.md 30 satırı geçmesin.

## Her fazın sonu
1. `python manage.py test`
2. Siteyi dene.
3. DURUM.md ve bu tabloyu güncelle.
4. `git add .` → `git status` (.env görünmemeli) → `git commit` → `git push`
5. Faz 2'den itibaren canlı siteyi kontrol et.

## Güncelleme atmak (yayından sonra)
Küçük değişikliği yerelde yap, testleri çalıştır, push et. Render otomatik yayınlar. Sorun çıkarsa Render panelinden önceki sürüme dön.
