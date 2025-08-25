# Smart Career Path Advisor

Platform berbasis microservices untuk membantu mahasiswa/lulusan baru memilih jalur karier sesuai minat, bakat, dan tren industri terkini. Frontend menggunakan Next.js. Backend terdiri dari layanan: User Profile, Industry Trends, Recommendations (ML), Adaptive Learning, dan Notifications. Terdapat API Gateway, Dockerfiles, serta manifest Kubernetes.

## Struktur

- `frontend/` Next.js (TypeScript) UI sesuai desain Figma
- `gateway/` API Gateway (Express)
- `profile-service/` User profile (Express + MongoDB)
- `trends-service/` FastAPI + Scrapy/BS4 untuk tren industri
- `recommendations-service/` FastAPI untuk rekomendasi karier (stub ML)
- `adaptive-learning-service/` FastAPI untuk learning path adaptif
- `notifications-service/` Express untuk push/email (stub)
- `k8s/` Manifests Kubernetes

## Jalankan secara lokal (Docker Compose)

1. Pastikan Docker terpasang.
2. Jalankan: `docker compose up --build`
3. Frontend default di `http://localhost:3000`

## Desain

Desain UI mengacu pada Figma: `https://www.figma.com/make/pbHmcRa1KiFz2wDWZRHdcj/Smart-Career-Path-Advisor-Platform?node-id=0-1&p=f&t=XX1AzLkBhXrxh42z-0`

## Pengembangan lokal (tanpa Docker)

- Frontend: `cd frontend && npm install && npm run dev`
- Gateway: `cd gateway && npm install && npm run dev`
- Services Node: `npm install && npm run dev`
- Services Python: `pip install -r requirements.txt && uvicorn app.main:app --reload`

## Kubernetes (minikube)

- `kubectl apply -f k8s/`
- Gunakan Ingress untuk mengakses layanan.

## Catatan

- Komponen ML, scraping, dan RL disediakan sebagai stub. Ganti dengan implementasi produksi sesuai kebutuhan.
