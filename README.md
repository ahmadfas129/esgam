# ESGAM - Institutional ESG Asset Management Platform

A complete production-ready institutional asset management platform focused on ESG (Environmental, Social, Governance) investing.

## 🌟 Features

- **Next.js 14 App Router** - Modern React framework with server components
- **TypeScript** - Full type safety
- **TailwindCSS** - Utility-first CSS framework
- **Prisma ORM** - Type-safe database access with SQLite
- **NextAuth** - Secure authentication with credentials provider
- **Stripe Integration** - Payment processing and subscription management
- **Multi-language Support** - 20 languages using next-intl
- **Role-based Access Control** - USER and ADMIN roles
- **Responsive Design** - Mobile-first approach
- **ESG-focused Design** - Professional institutional aesthetic

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

The `.env.local` file is already configured with:
- Database URL (SQLite)
- NextAuth configuration
- Stripe API keys (test mode)

### 3. Initialize Database

```bash
# Generate Prisma client
npx prisma generate

# Push schema to database
npm run db:push

# Seed database with admin user
npm run db:seed
```

### 4. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 🔐 Admin Credentials

```
Email: admin@esgam.com
Password: @Abc123456
```

## 📁 Project Structure

```
esgam/
├── app/
│   ├── [locale]/              # Internationalized routes
│   │   ├── page.tsx           # Home page
│   │   ├── strategies/        # Investment strategies
│   │   ├── research/          # ESG research
│   │   ├── insights/          # Market insights
│   │   ├── pricing/           # Pricing plans
│   │   ├── login/             # Login page
│   │   ├── signup/            # Signup page
│   │   ├── dashboard/         # User dashboard
│   │   └── admin/             # Admin dashboard
│   ├── api/
│   │   ├── auth/              # NextAuth routes
│   │   ├── checkout/          # Stripe checkout
│   │   └── webhook/           # Stripe webhooks
│   └── globals.css            # Global styles
├── components/
│   ├── Navbar.tsx             # Navigation component
│   └── Footer.tsx             # Footer component
├── lib/
│   ├── auth.ts                # NextAuth configuration
│   ├── prisma.ts              # Prisma client
│   ├── stripe.ts              # Stripe client
│   └── session.ts             # Session helpers
├── messages/                   # Translation files (20 languages)
│   ├── en.json
│   ├── es.json
│   ├── fr.json
│   └── ...
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Database seeding
└── middleware.ts              # Route protection & i18n
```

## 🎨 Color Scheme

- **Primary**: Deep Forest Green (#0B3D2E)
- **Secondary**: Dark Charcoal (#1C1F26)
- **Accent**: Emerald (#00A86B)
- **Background**: Light gray sections + white cards

## 📊 Database Schema

### User Model
- id, name, email, password
- role (USER | ADMIN)
- timestamps

### Subscription Model
- id, userId, plan, amount
- stripeSessionId
- status (ACTIVE | INACTIVE | CANCELED)
- timestamps

### Report Model
- id, title, description, category
- content, published
- timestamps

## 💳 Pricing Plans

1. **Individual Investor** - $49/month
   - ESG Portfolio Analytics
   - Monthly Market Reports
   - Basic Research Access
   - Email Support

2. **Professional Advisor** - $149/month
   - Advanced Analytics Dashboard
   - Weekly Research Updates
   - Client Reporting Tools
   - Priority Support
   - API Access

3. **Institutional Access** - $499/month
   - Full Platform Access
   - Custom Research
   - Dedicated Account Manager
   - White-label Solutions
   - 24/7 Premium Support

## 🌍 Supported Languages

English, Spanish, French, German, Portuguese, Italian, Dutch, Arabic, Chinese, Japanese, Korean, Hindi, Turkish, Russian, Swedish, Polish, Indonesian, Thai, Vietnamese, Urdu

## 🛡️ Security Features

- Password hashing with bcrypt
- JWT-based session management
- Protected routes with middleware
- Role-based access control
- Secure Stripe integration
- Environment variable protection

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `DATABASE_URL`
   - `NEXTAUTH_URL`
   - `NEXTAUTH_SECRET`
   - `STRIPE_PUBLIC_KEY`
   - `STRIPE_SECRET_KEY`
4. Deploy

### Other Platforms

The app can be deployed to:
- AWS Amplify
- Netlify
- Railway
- Render
- DigitalOcean App Platform

### Build Commands

```bash
# Production build
npm run build

# Start production server
npm start
```

## 📝 Environment Variables

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"
STRIPE_PUBLIC_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
```

## 🔧 Development Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
npm run db:push      # Push schema to database
npm run db:seed      # Seed database
```

## 📦 Key Dependencies

- **next**: 14.1.0
- **react**: 18.2.0
- **typescript**: 5.x
- **prisma**: 5.9.1
- **next-auth**: 4.24.5
- **next-intl**: 3.9.0
- **stripe**: 14.14.0
- **bcrypt**: 5.1.1
- **tailwindcss**: 3.3.0
- **lucide-react**: Icons

## 🎯 Features Checklist

- ✅ Multi-language support (20 languages)
- ✅ Authentication (Login/Signup)
- ✅ Role-based access (USER/ADMIN)
- ✅ Stripe payment integration
- ✅ User dashboard
- ✅ Admin dashboard
- ✅ Protected routes
- ✅ Responsive design
- ✅ ESG-focused content
- ✅ Professional styling
- ✅ Database with Prisma
- ✅ API routes
- ✅ SEO-friendly

## 📚 API Routes

### Authentication
- `POST /api/auth/signup` - Create new user
- `POST /api/auth/[...nextauth]` - NextAuth handlers

### Payments
- `POST /api/checkout` - Create Stripe checkout session
- `POST /api/webhook/stripe` - Handle Stripe webhooks

## 🤝 Contributing

This is a production-ready template. Feel free to customize:
- Brand colors in `tailwind.config.ts`
- Content in translation files
- Database schema in `prisma/schema.prisma`
- Styling in components

## 📄 License

Private - All rights reserved

## 🌐 Production URL

Deploy to your domain and update:
- `NEXTAUTH_URL` in `.env.local`
- Stripe redirect URLs
- Social meta tags

## 📞 Support

For support, contact: admin@esgam.com

---

Built with ❤️ for sustainable investing
