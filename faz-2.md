# Faz 2: Yayın ve alan adı

**Yeni sohbete ekle:** .cursor/rules/proje.mdc, docs/DURUM.md, bu dosya, config/settings.py, requirements.txt

## Senin işin
- [ ] masterstore.cc alan adını satın al (almadıysan)
- [ ] Render hesabı aç; web servisi ve PostgreSQL oluştur
- [ ] DNS kayıtlarını Render'ın gösterdiği şekilde alan adı paneline gir

## Sohbete yapıştır
```text
Ekteki kurallara uy. Yalnızca Faz 2 (Yayın ve alan adı) üzerinde çalış.
Görevler:
- build.sh yaz: bağımlılık kurulumu, collectstatic, migrate
- Başlatma komutu: `gunicorn config.wsgi:application`
- WhiteNoise, HTTPS yönlendirme, güvenli çerezler, SECURE_PROXY_SSL_HEADER
- www adresini ana alan adına yönlendir
- Render ortam değişkenlerini ve adımlarını docs/YAYIN.md dosyasına yaz
- Yönetici hesabı oluşturma adımını anlat
Adım adım ilerle, komutları ver, hata alırsam çöz. Sonunda DURUM.md güncellemesini yaz.
```

## Bitti sayılır
- [ ] https://masterstore.cc SSL ile açılır
- [ ] main dalına push otomatik yayınlanır

**Commit:** `Faz 2: Yayın ve alan adı`
