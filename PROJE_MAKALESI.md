# MasterStore: Yapay Zekâ Destekli Çevrim İçi Kitap Mağazası

_Bu metin tasarım aşamasında yazılmıştır; proje sonunda gerçekleşen duruma göre güncellenecektir._

## Problem tanımı
Çevrim içi kitap alışverişinde okur, ne istediğini kitap adıyla değil çoğu zaman konu, ruh hali veya bütçe olarak bilir. Klasik arama bu tür isteklere zayıf yanıt verir. Küçük satıcılar için de katalog, stok ve siparişi tek yerden yönetmek gerekir.

## Çözüm
MasterStore; katalog, arama, sepet, sipariş, ödeme ve yönetim paneli sunar. Gemini destekli kitap danışmanı, kullanıcının isteğine göre yalnızca mağazada bulunan kitapları önerir.

## Mimari
```text
Tarayıcı ──HTTPS──► Django (Render) ──► PostgreSQL
                      ├──► S3 uyumlu depo (kapaklar)
                      ├──► iyzico (ödeme)
                      └──► Gemini (kitap danışmanı)
```
Danışman önce veritabanında arama yapar, modele yalnızca birkaç aday kitap gönderir. Bu yaklaşım maliyeti düşürür ve olmayan kitap önerme riskini azaltır.

## Hedef kitle
Öğrenciler, ne okuyacağına karar veremeyen okurlar ve uygun fiyatlı kitap arayanlar.

## Kazanımlar
Veritabanı tasarımı, web güvenliği, ödeme entegrasyonu, üretken yapay zekâ kullanımı, sunucuya yayın ve sürüm yönetimi.

## Sınırlılıklar
Danışman hatalı yorum yapabilir. Gerçek ödeme alınabilmesi için satıcı kaydı ve ödeme kuruluşu onayı gerekir.
