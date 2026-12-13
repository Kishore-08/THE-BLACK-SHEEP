# ThreadCraft - Enterprise Clothing E-Commerce Architecture & Development Timeline

## 1. Executive Summary & Tech Lead Development Timeline

Based on the 5-page specification, below is the strategic 6-phase engineering timeline:

| Phase | Milestone | Duration | Key Deliverables & Tech Stack |
|---|---|---|---|
| **Phase 1** | **Data Modeling & Core Backend** *(Current)* | Week 1 - 2 | PostgreSQL schema, MedusaJS-compatible domain entities, Fabric Spec modeling (GSM, Lea, Yarn count, SPI, EPI, PPI, Twist), JWT auth, in-memory/relational store, Seeding. |
| **Phase 2** | **Tax, Logistics & Commerce Engine** *(Current)* | Week 3 - 4 | Indian Apparel GST Engine (5% <= ₹1000, 12% > ₹1000, CGST/SGST/IGST), Shiprocket logistics connector (AWB, Delhivery/BlueDart rates, tracking timeline), Resend emails. |
| **Phase 3** | **Search & Payments Layer** *(Current)* | Week 5 | Meilisearch indexing & faceted search (GSM brackets, sizes, colors, fabric types), Razorpay (UPI/Cards) & Stripe checkout integration. |
| **Phase 4** | **Stitch Storefront & Admin Portal** *(Current)* | Week 6 - 7 | Responsive Stitch apparel storefront, Fabric Tech Pack viewer, Cart drawer, Checkout flow, Live Shiprocket order tracking, and Medusa-like Admin Portal. |
| **Phase 5** | **Local Testing & GitHub Repository** | Week 8 | Unit/integration testing, Docker Compose orchestration (Postgres + Meilisearch + App), Git versioning, GitHub push. |
| **Phase 6** | **Cloud Deployment (Oracle Ampere A1 + Vercel)** | Week 9 - 10 | Oracle Cloud Always Free VM setup (4 OCPU, 24GB RAM), Docker Swarm/Compose, OCI Object Storage for garment images, Cloudflare CDN/WAF & SSL. |

---

## 2. Architecture Overview (From PDF Specifications)

- **Frontend**: Responsive React / Next.js architecture with Tailwind CSS, Stitch clothing design aesthetics, faceted filters.
- **Backend**: Node.js + Express (MedusaJS core engine) exposing clean REST APIs.
- **Database**: PostgreSQL (Dockerized on Oracle Cloud Always Free VM with block storage backups).
- **Search**: Meilisearch for ultra-low latency product discovery and fabric filtering.
- **Taxation**: Custom Indian Apparel GST Engine adhering to HSN 6109 / 6205 / 6110 rules.
- **Shipping**: Shiprocket API integration for courier rates, consignment manifest, and automated AWB tracking.
- **Payments**: Razorpay (India domestic UPI & NetBanking) + Stripe (International cards).
- **Notifications**: Resend for transactional email dispatch.
- **Fabric Engineering Specs (Page 3 & 4)**: Built-in tech pack data model supporting GSM (160 to 415), Lea count (Flax), Yarn count (Ne/Nm), SPI, EPI/PPI, and machine compatibility (DTG printing, single needle lockstitch, 5-thread overlock).

---

## 3. How to Run Locally

### Option A: Standard Node Development Server
```bash
# 1. Install dependencies
npm install

# 2. Run full-stack dev server (Express backend + Vite HMR on port 3000)
npm run dev

# 3. Access in browser
http://localhost:3000
```

### Option B: Docker Compose (PostgreSQL + Meilisearch + App)
```bash
# 1. Build and spin up the complete stack
docker compose up --build -d

# 2. Check running services
docker compose ps

# 3. View live server logs
docker compose logs -f app
```

---

## 4. How to Push to GitHub

Follow these steps to initialize and push this codebase to your GitHub repository:

```bash
# 1. Initialize git if not already done
git init

# 2. Stage all project files
git add .

# 3. Commit with semantic message
git commit -m "feat: complete modular clothing e-commerce platform with GST, Shiprocket, Razorpay and Stitch UI"

# 4. Create repository on GitHub (e.g. https://github.com/your-username/threadcraft-ecommerce)

# 5. Set main branch and link remote
git branch -M main
git remote add origin https://github.com/your-username/threadcraft-ecommerce.git

# 6. Push to GitHub
git push -u origin main
```

---

## 5. Oracle Cloud Infrastructure (OCI) Always Free Production Deployment

Oracle Cloud provides an **Always Free Ampere A1 Compute VM** (4 OCPU ARM64, 24GB RAM, 200GB Block Volume) which hosts the entire stack at **₹0 monthly cost**:

1. **Launch Oracle VM**:
   - Shape: `VM.Standard.A1.Flex` (4 OCPU, 24 GB RAM, Ubuntu 22.04 LTS).
   - Ingress Rules: Open ports 80, 443, 22 in Oracle VCN Security List.

2. **Server Setup**:
   ```bash
   # Connect to VM
   ssh -i your-key.pem ubuntu@<ORACLE_VM_PUBLIC_IP>

   # Install Docker & Docker Compose
   curl -fsSL https://get.docker.com -o get-docker.sh
   sudo sh get-docker.sh
   sudo usermod -aG docker ubuntu

   # Clone your GitHub repo
   git clone https://github.com/your-username/threadcraft-ecommerce.git
   cd threadcraft-ecommerce

   # Configure production environment variables
   cp .env.example .env
   nano .env

   # Spin up the containers
   docker compose up -d
   ```

3. **Domain & SSL**:
   - Point your DNS A record from Cloudflare to your Oracle Cloud VM IP.
   - Cloudflare provides free SSL, DDoS protection, and global CDN caching.
