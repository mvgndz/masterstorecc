# Faz 1: İskelet ve GitHub

**Yeni sohbete ekle:** .cursor/rules/proje.mdc, docs/DURUM.md, bu dosya

## Senin işin
- [ ] Python 3.13, Git ve bir kod editörü kur
- [ ] GitHub'da `masterstore` deposu aç

## Sohbete yapıştır
```text
Ekteki kurallara uy. Yalnızca Faz 1 (İskelet ve GitHub) üzerinde çalış.
Görevler:
- Django projesini ve yapıdaki uygulamaları oluştur
- E-posta ile giriş yapan özel User modelini ilk migrasyondan önce kur
- Ayarları ortam değişkeninden oku (SECRET_KEY, DEBUG, ALLOWED_HOSTS, CSRF_TRUSTED_ORIGINS, DATABASE_URL)
- requirements.txt (sürümler aşağıda), .python-version, .env.example, .gitignore
- Temel şablon: üst menü, alt bilgi, tasarım değişkenleri, ana sayfa, 404 ve 500
- `/health/` uç noktası ve ilk testler
- GitHub Actions ile her push'ta test çalıştır
Sürümler: Django==5.2.20 google-genai==3.8.0 gunicorn==27.0.1 whitenoise==6.12.0
psycopg[binary]==3.3.10 dj-database-url==3.1.2 python-dotenv==1.2.4
Adım adım ilerle, komutları ver, hata alırsam çöz. Sonunda DURUM.md güncellemesini yaz.
```

## Bitti sayılır
- [ ] `python manage.py test` geçer
- [ ] Site yerelde açılır
- [ ] Kod GitHub'da, .env yok

**Commit:** `Faz 1: İskelet ve GitHub`
