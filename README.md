# MasterStore

## Kurulum

Gerekenler: Node.js 22.12+, PostgreSQL 16 (veya Docker).

1. `.env.example` dosyasını `.env` olarak kopyalayın; `CHANGE_ME` yazan iki yere aynı parolayı yazın.
2. Docker kullanıyorsanız: `docker compose up -d --wait`
3. `npm install`
4. `npm run db:deploy`
5. `npm run dev` → http://localhost:3000 — veritabanı kontrolü: http://localhost:3000/api/health

Not: Prisma 7'de kalın. npm'deki `latest` etiketi 8.0 sürüm adayını gösteriyor; `prisma@latest` kurmayın.

## Komutlar

| Komut | İş |
| --- | --- |
| `npm run check` | Format, lint, tip kontrolü, testler (veritabanı açık olmalı) |
| `npm run build` | Production derlemesi |
| `npm run db:migrate` | Geliştirmede migration oluştur ve istemciyi üret |
| `npm run db:deploy` | Mevcut migration'ları uygula (CI ve production) |
