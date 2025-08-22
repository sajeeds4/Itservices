# GMS IT Services & Consultancy

A modern, full-stack web application for GMS IT Services & Consultancy built with React, Strapi CMS, and PostgreSQL.

## 🚀 Quick Start

### Prerequisites
- Git
- Docker and Docker Compose

### One-Click Setup

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd alpha
   ```

2. **Setup dependencies:**
   ```bash
   ./setup.sh
   ```

3. **Start the application:**
   ```bash
   ./start.sh
   ```

4. **Access your application:**
   - Main Application: http://localhost:8080
   - Strapi Admin: http://localhost:8080/admin
   - API Endpoints: http://localhost:8080/api

### First Time Setup

1. Go to http://localhost:8080/admin
2. Create your admin account (suggested: username `sajeed`, password `12345`)
3. Start adding content through the Strapi admin panel

## 📁 Project Structure

```
├── frontend/           # React + Vite application
├── backend/            # Strapi CMS
├── docker-compose.yml  # Multi-service orchestration
└── README.md          # This file
```

## 🔧 Quick Start

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for local development)
- Git

### 1. Clone and Setup
```bash
git clone <repository-url>
cd gms-it-website

# Copy environment files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### 2. Start All Services
```bash
# Start all services (PostgreSQL, Strapi, React)
docker-compose up --build

# Or run in background
docker-compose up -d --build
```

### 3. Access Applications
- **Frontend (React)**: http://localhost:5173
- **Backend (Strapi Admin)**: http://localhost:1337/admin
- **PostgreSQL**: localhost:5432

### 4. Setup Strapi Admin
1. Visit http://localhost:1337/admin
2. Create your admin account
3. Start adding content to the CMS

## 📊 Content Types

The following content types are pre-configured in Strapi:

### 1. Global Settings (Single Type)
- Site title, logo, footer text
- Social media links
- Default SEO settings

### 2. Services (Collection)
- Web Development
- ERP Solutions (Odoo, NextERP)
- Digital Marketing (SEO/SEM, Lead Generation)
- Product Engineering
- Cloud Services (AWS, Azure, GCP)
- Networking & Security
- AI Solutions

### 3. Industries (Collection)
- Retail, Healthcare, Manufacturing
- Education, Finance, Real Estate
- E-commerce, Logistics, Hospitality

### 4. Case Studies (Collection)
- Project showcases with related services/industries
- Images and detailed content

### 5. Blog Posts (Collection)
- Technical articles and company updates
- Tags and featured images

### 6. Contact Messages (Collection)
- Form submissions from the contact page

## 🛠 Development

### Frontend Development
```bash
cd frontend
npm install
npm run dev  # Runs on http://localhost:5173
```

### Backend Development
```bash
cd backend
npm install
npm run develop  # Runs on http://localhost:1337
```

### Building for Production
```bash
# Frontend
cd frontend
npm run build

# Backend (Strapi)
cd backend
npm run build
```

## 🌐 API Endpoints

All API endpoints are available at `http://localhost:1337/api/`

### Key Endpoints:
- `GET /api/global-setting` - Site settings
- `GET /api/services` - All services
- `GET /api/services?filters[slug][$eq]=service-slug` - Single service
- `GET /api/industries` - All industries
- `GET /api/case-studies` - Case studies
- `GET /api/blog-posts` - Blog posts
- `POST /api/contact-messages` - Submit contact form

## 📱 Features

### ✅ Implemented
- **Responsive Design**: Mobile-first TailwindCSS
- **React Router**: Client-side navigation
- **Global State**: Context API for site settings
- **API Integration**: Axios with error handling
- **Form Handling**: Contact form with validation
- **SEO Ready**: Meta tags and structured data
- **Docker Setup**: Complete containerization

### 🔄 Pages & Routes
- `/` - Home (Hero, Services, Industries, CTA)
- `/services` - Services overview
- `/services/:slug` - Service detail pages
- `/industries` - Industries overview  
- `/industries/:slug` - Industry detail pages
- `/about-us` - Company information
- `/case-studies` - Project showcases
- `/case-studies/:slug` - Case study details
- `/blog` - Blog listing
- `/blog/:slug` - Blog post details
- `/contact` - Contact form & info

## 🎨 Design System

### Colors (TailwindCSS)
- **Primary**: Blue color palette (`primary-50` to `primary-900`)
- **Neutral**: Grays for text and backgrounds
- **Success/Error**: Green and red for form states

### Components
- Header with responsive navigation
- Footer with site links
- Layout wrapper for consistent page structure
- Reusable form components

## 🔒 Environment Variables

### Frontend (.env)
```env
VITE_STRAPI_URL=http://localhost:1337/api
```

### Backend (.env)
```env
DATABASE_CLIENT=postgres
DATABASE_HOST=postgres
DATABASE_PORT=5432
DATABASE_NAME=strapi
DATABASE_USERNAME=strapi
DATABASE_PASSWORD=strapi
```

## 📈 Next Steps

1. **Add Content**: Populate Strapi with real content
2. **Customize Design**: Modify TailwindCSS theme
3. **Add Features**: Image optimization, caching
4. **Deploy**: Set up production deployment
5. **SEO**: Add meta tags, sitemap, analytics
6. **Performance**: Image optimization, lazy loading

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support or questions:
- Email: contact@gmsit.com
- Phone: +1 (234) 567-890

---

**GMS IT Services & Consultancy** - Professional IT solutions for business growth.
