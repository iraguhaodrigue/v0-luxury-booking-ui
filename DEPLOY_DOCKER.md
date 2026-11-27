# Deploy KILUVA Booking Site with Docker (DigitalOcean + Plesk)

This guide puts the website on your droplet inside a Docker container.
The site listens only on the server itself (port 3005). Plesk then sends
your domain's visitors to that port and handles HTTPS.

The `backend/` folder (Python API) is NOT needed. The website talks
directly to Supabase.

---

## 1. Put the code on the server

SSH into the droplet:

```bash
ssh root@YOUR_SERVER_IP
mkdir -p /opt/kiluva && cd /opt/kiluva
git clone https://github.com/iraguhaodrigue/v0-luxury-booking-ui.git web
cd web
```

(If the repo is private again, upload the zip instead and unzip it into `/opt/kiluva/web`.)

## 2. Add your settings

```bash
cp .env.production.example .env
nano .env
```

Fill in:
- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Supabase -> Project Settings -> API)
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_APP_URL` = your real address, e.g. `https://booking.kiluva.rw`
- `NEXT_PUBLIC_WHATSAPP_NUMBER` = your WhatsApp number with country code, no + or spaces (e.g. `250788123456`). The "Chat with us" button only shows when this is set.
- `HOST_PORT` = 3005 (change it only if 3005 is already used: `ss -ltnp | grep 3005`)

Never commit `.env` to GitHub. It is already in `.gitignore`.

## 3. Build and start

```bash
docker compose up -d --build
docker compose logs -f      # press Ctrl+C to stop watching
curl -I http://127.0.0.1:3005   # should show HTTP/1.1 200
```

The first build takes about 3-5 minutes.

## 4. Connect the domain in Plesk

1. DNS (Cloudflare): add an **A record** for your domain/subdomain -> server IP.
2. Plesk -> **Websites & Domains** -> add the domain or subdomain.
3. Get HTTPS: **SSL/TLS Certificates** -> Let's Encrypt.
   (If Cloudflare is orange-cloud, set Cloudflare SSL mode to **Full (strict)**.)
4. Open the domain -> **Apache & nginx Settings**.
   - Turn **off** "Proxy mode".
   - In **Additional nginx directives** paste:

```nginx
location / {
    proxy_pass http://127.0.0.1:3005;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

5. Click **OK**, then open the domain in the browser.

## 5. Supabase login settings

Supabase -> **Authentication -> URL Configuration**:
- **Site URL**: your new address (e.g. `https://booking.kiluva.rw`)
- **Redirect URLs**: add `https://booking.kiluva.rw/**`

Without this, sign-up and login emails will point to the old address.

## 6. Updating later

```bash
cd /opt/kiluva/web
git pull
docker compose up -d --build
```

If you change any `NEXT_PUBLIC_...` value in `.env`, you must rebuild
(the command above), because those values are built into the site.

## Changing the photos

All website photos are listed in one file: `lib/constants/site-photos.ts`.
To use your own photo:
1. Put the photo in `public/photos/` (for example `public/photos/huye.jpg`), or use an image link.
2. In `site-photos.ts`, change `src` to `'/photos/huye.jpg'` and update `alt` and `credit`.
3. Push and rebuild: `git pull && docker compose up -d --build`.

The server resizes each photo once (to AVIF/WebP) and keeps it in the `image-cache` volume,
so visitors get small, fast images. The very first visit after a rebuild can be a little slower.
The server must be able to reach `images.unsplash.com` while Unsplash photos are used.

Two photos are of nearby places and should be replaced when you have real ones:
- Rubavu uses a Lake Kivu photo taken at Kibuye.
- Huye uses a photo of the road to Nyungwe Forest.

## Useful commands

| What | Command |
|---|---|
| See if it runs | `docker ps` |
| Logs | `docker compose logs -f` |
| Restart | `docker compose restart` |
| Stop | `docker compose down` |
| Clean old images | `docker image prune -f` |
