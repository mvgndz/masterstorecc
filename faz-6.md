# Faz 6: Sipariş ve stok

**Yeni sohbete ekle:** .cursor/rules/proje.mdc, docs/DURUM.md, bu dosya, orders/, cart/, catalog/models.py

## Senin işin
- [ ] Kargo ücreti ve ücretsiz kargo sınırını belirle

## Sohbete yapıştır
```text
Ekteki kurallara uy. Yalnızca Faz 6 (Sipariş ve stok) üzerinde çalış.
Görevler:
- Ödeme öncesi özet: adres, kalemler, kargo, toplam
- Order ve OrderItem; fiyat sipariş anında kopyalanır
- Stoğu transaction ve select_for_update ile düş
- Ödenmeyen siparişi süre sonunda iptal edip stoğu iade eden komut ve zamanlanması
- Siparişlerim sayfası; panelde durum güncelleme
- Testler: eşzamanlı son ürün, tekrar gönderim
Adım adım ilerle, komutları ver, hata alırsam çöz. Sonunda DURUM.md güncellemesini yaz.
```

## Bitti sayılır
- [ ] Stok eksiye düşmez
- [ ] Kullanıcı başkasının siparişini göremez

**Commit:** `Faz 6: Sipariş ve stok`
