# ESGAM - Quick Reference Guide

## 🚀 Quick Start (2 Minutes)

```powershell
# 1. Navigate to project
cd "d:\New 12 websites\esgam"

# 2. Run setup script (does everything automatically)
.\setup.ps1

# 3. Add your logo as logo.png to the public folder

# 4. Start development server
npm run dev

# 5. Visit http://localhost:3000
```

## 🔑 Login Credentials

**Admin Account:**
```
Email: admin@esgam.com
Password: @Abc123456
```

## 📋 Essential Commands

```powershell
# Development
npm run dev              # Start dev server (http://localhost:3000)
npm run build            # Build for production
npm start                # Run production build

# Database
npm run db:push          # Push schema to database
npm run db:seed          # Seed with admin user
npx prisma studio        # Open database GUI (http://localhost:5555)

# Maintenance
npm install              # Install dependencies
npx prisma generate      # Regenerate Prisma client
npm update               # Update packages
```

## 🌐 Important URLs

```
Home:           http://localhost:3000
Strategies:     http://localhost:3000/strategies
Research:       http://localhost:3000/research
Insights:       http://localhost:3000/insights
Pricing:        http://localhost:3000/pricing
Login:          http://localhost:3000/login
Signup:         http://localhost:3000/signup
Dashboard:      http://localhost:3000/dashboard (login required)
Admin:          http://localhost:3000/admin (admin only)
Database GUI:   http://localhost:5555 (after running prisma studio)
```

## 🎨 Logo Setup

**IMPORTANT:** Save the uploaded logo as:
```
Location: d:\New 12 websites\esgam\public\logo.png
Format: PNG
Recommended Size: 200x200px or similar
```

The logo is referenced in: `components/Navbar.tsx`

## 💳 Test Stripe Payments

**Test Card:**
```
Card Number: 4242 4242 4242 4242
Expiry: Any future date (e.g., 12/34)
CVC: Any 3 digits (e.g., 123)
ZIP: Any 5 digits (e.g., 12345)
```

## 🔧 Configuration Files

```
.env.local              # Environment variables
prisma/schema.prisma    # Database schema
tailwind.config.ts      # Styling configuration
next.config.js          # Next.js configuration
middleware.ts           # Route protection & i18n
```

## 🌍 Language Codes

```
en = English       es = Spanish       fr = French
de = German        pt = Portuguese    it = Italian
nl = Dutch         ar = Arabic        zh = Chinese
ja = Japanese      ko = Korean        hi = Hindi
tr = Turkish       ru = Russian       sv = Swedish
pl = Polish        id = Indonesian    th = Thai
vi = Vietnamese    ur = Urdu
```

Access pages in different languages:
- `/en/pricing` - English
- `/es/pricing` - Spanish
- `/fr/pricing` - French

## 📁 Key Directories

```
app/[locale]/          # All pages (internationalized)
components/            # Reusable components
lib/                   # Utility functions & configs
prisma/                # Database schema & seeds
messages/              # Translation files
public/                # Static assets (add logo here!)
```

## 🎯 Common Tasks

### Add New Page
1. Create `app/[locale]/yourpage/page.tsx`
2. Add translations to `messages/*.json`
3. Add link to `components/Navbar.tsx`

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: "#0B3D2E",
  secondary: "#1C1F26",
  accent: "#00A86B",
}
```

### Modify Pricing
Edit `app/[locale]/pricing/page.tsx`
- Change prices
- Add/remove plans
- Update features

### Add Translation
1. Create `messages/xx.json` (xx = language code)
2. Add to `middleware.ts` locales array
3. Add to navbar language dropdown

## 🐛 Troubleshooting

**Port in use:**
```powershell
npm run dev -- -p 3001
```

**Database issues:**
```powershell
Remove-Item prisma/dev.db
npm run db:push
npm run db:seed
```

**Module not found:**
```powershell
rm -rf node_modules
npm install
```

**Prisma errors:**
```powershell
npx prisma generate
npm run db:push
```

## 📊 Project Status Checks

```powershell
# Check if server is running
# Visit: http://localhost:3000

# Check database
npx prisma studio

# Check for errors
# Look in terminal for console logs

# Check environment
cat .env.local
```

## 🔐 Security Checklist

- [ ] Admin password changed from default
- [ ] NEXTAUTH_SECRET is secure random string (production)
- [ ] Using production Stripe keys (production)
- [ ] HTTPS enabled (production)
- [ ] Environment variables not committed to git
- [ ] Database backups configured (production)

## 📱 Testing Checklist

- [ ] Home page loads
- [ ] Language switching works
- [ ] Login with admin credentials
- [ ] Access admin dashboard
- [ ] Create new user account
- [ ] Select pricing plan (test Stripe)
- [ ] View user dashboard
- [ ] Test on mobile device
- [ ] Test all navigation links

## 📞 Support Resources

1. **README.md** - Project overview
2. **INSTALLATION.md** - Setup guide
3. **DEPLOYMENT.md** - Production deployment
4. **FEATURES.md** - Complete feature list
5. **This file** - Quick reference

## 💡 Pro Tips

1. **Use the setup script**: `.\setup.ps1` does everything automatically
2. **Use Prisma Studio**: Visual database management at http://localhost:5555
3. **Check console**: Most errors show helpful messages
4. **Test with admin**: Full access to see all features
5. **Use test Stripe keys**: Never charge real cards in development

## 🚀 Deployment Quick Links

**Vercel** (Recommended):
1. Push to GitHub
2. Import on vercel.com
3. Add environment variables
4. Deploy

**Railway**:
1. Connect GitHub
2. Add PostgreSQL
3. Update DATABASE_URL
4. Deploy

**Self-Hosted**:
1. See DEPLOYMENT.md
2. Set up VPS
3. Configure Nginx
4. Use PM2

## 📈 After Launch

1. Monitor error logs
2. Check Stripe dashboard for payments
3. Review user feedback
4. Update content regularly
5. Keep dependencies updated

## 🎓 Learn More

- Next.js: https://nextjs.org/docs
- Prisma: https://www.prisma.io/docs
- NextAuth: https://next-auth.js.org
- Stripe: https://stripe.com/docs
- TailwindCSS: https://tailwindcss.com/docs

---

**Need Help?** Check INSTALLATION.md for detailed steps or DEPLOYMENT.md for production guidance.

**Ready to Start?** Run `.\setup.ps1` and you're good to go!
