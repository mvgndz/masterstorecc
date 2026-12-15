@AGENTS.md

# MasterStore

Kitap satış platformu (masterstore.cc). 10 faz; kullanıcı onay vermeden sonraki faza geçme.
Mimari ve faz durumu: docs/ARCHITECTURE.md

- Ortam değişkenleri yalnızca `getEnv()`, veritabanı yalnızca `getDb()` üzerinden.
- Girdiler Zod ile doğrulanır; sahte/yer tutucu özellik eklenmez.
- Teslimden önce: `npm run check && npm run build`.
- Yalnızca değişecek dosyaları incele.
