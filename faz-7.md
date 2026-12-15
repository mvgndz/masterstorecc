# Faz 7: Ödeme ve e-postalar

**Yeni sohbete ekle:** .cursor/rules/proje.mdc, docs/DURUM.md, bu dosya, orders/, payments/, config/settings.py

## Senin işin
- [ ] iyzico test (sandbox) hesabı aç, anahtarları ortam değişkenine gir
- [ ] Gerçek satış için şirket ve vergi kaydı ile canlı üyelik başvurusunu başlat

## Sohbete yapıştır
```text
Ekteki kurallara uy. Yalnızca Faz 7 (Ödeme ve e-postalar) üzerinde çalış.
Görevler:
- iyzico Ödeme Formu (Checkout Form) entegrasyonu
- Ödeme sonucunu sunucudan iyzico'ya sorarak doğrula; tutarı karşılaştır
- Aynı bildirim iki kez gelirse tek kez işle
- Test anahtarı kullanılırken sitede 'Test ödemesi, gerçek tahsilat yapılmaz' uyarısı göster
- Sipariş onayı ve kargo e-postaları
- Testler: başarılı, başarısız, tutar uyuşmazlığı
Adım adım ilerle, komutları ver, hata alırsam çöz. Sonunda DURUM.md güncellemesini yaz.
```

## Bitti sayılır
- [ ] Test kartıyla sipariş 'paid' olur
- [ ] Başarısız ödemede stok geri döner

**Commit:** `Faz 7: Ödeme ve e-postalar`
