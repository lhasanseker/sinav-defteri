# Sınav Defteri

AÖL 2026–2027 1. dönem derslerine göre hazırlanmış, sıfır bağımlılıklı, çevrimdışı destekli (PWA) çalışma uygulaması.

Kullanım detayları için [KULLANIM.md](./KULLANIM.md) dosyasına bakabilirsin.

## Sunucuda Yayınlama

### 1. Docker Compose ile (önerilen)

```bash
git clone https://github.com/lhasanseker/sinav-defteri.git
cd sinav-defteri
docker compose up -d --build
```

Varsayılan olarak `4173` portundan yayın yapar. Farklı bir port için:

```bash
PORT=8080 docker compose up -d --build
```

### 2. Doğrudan Node.js ile (Node 20+)

```bash
HOST=0.0.0.0 PORT=4173 node sunucu.mjs
```

Veya CLI parametreleriyle:

```bash
node sunucu.mjs --host=0.0.0.0 --port=4173
```

### 3. Statik Dosya Olarak (Nginx / Caddy)

Uygulamanın tamamı `app/` klasöründeki statik dosyalardan oluşur. İstersen doğrudan `app/` klasörünü Nginx, Caddy veya benzeri bir web sunucusuyla sunabilirsin.

## Yerel Çalıştırma (Windows)

- Bilgisayarda açmak için `Baslat.cmd`
- Cloudflare tüneli ile telefondan açmak için `Telefonda-Ac.cmd`
