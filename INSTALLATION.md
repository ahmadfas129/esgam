# INSTALLATION & SETUP GUIDE

## Step-by-Step Installation

### 1. Install Node.js Dependencies

Open PowerShell in the project directory and run:

```powershell
npm install
```

This will install all required packages including:
- Next.js 14
- TypeScript
- Prisma
- NextAuth
- Stripe
- TailwindCSS
- next-intl
- And all other dependencies

### 2. Add the Logo

**IMPORTANT**: Save the uploaded logo image as `logo.png` in the `public` folder:
- Path: `d:\New 12 websites\esgam\public\logo.png`
- The logo should be in PNG format
- Recommended size: 200x200px or similar square/rectangular format

### 3. Initialize the Database

Run these commands in order:

```powershell
# Generate Prisma Client
npx prisma generate

# Create database and tables
npm run db:push

# Seed database with admin user and sample data
npm run db:seed
```

You should see:
```
✅ Admin user created: admin@esgam.com
✅ Sample reports created
🎉 Seeding completed!
```

### 4. Start Development Server

```powershell
npm run dev
```

The application will start at: http://localhost:3000

### 5. Test the Application

1. **Visit Home Page**: http://localhost:3000
   - Should show homepage in English
   - Navbar with language dropdown (20 languages)
   
2. **Test Language Switching**:
   - Click globe icon in navbar
   - Select different language
   - Page should reload in selected language

3. **Test Login** (Admin):
   - Click "Login" in navbar
   - Email: `admin@esgam.com`
   - Password: `@Abc123456`
   - Should redirect to dashboard

4. **Test Admin Dashboard**:
   - After login, click "Admin" in navbar
   - Should see user management, subscriptions, revenue stats

5. **Test Signup**:
   - Logout and click "Sign Up"
   - Create a new user account
   - Login with new credentials

6. **Test Pricing & Stripe**:
   - Visit /pricing page
   - Click "Select Plan" on any plan
   - Should redirect to Stripe checkout (test mode)
   - Use test card: 4242 4242 4242 4242

## Environment Variables

Already configured in `.env.local`:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-super-secret-key-change-this-in-production"
STRIPE_PUBLIC_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
```

For production, update:
- `NEXTAUTH_URL` to your domain
- `NEXTAUTH_SECRET` to a secure random string
- Use production Stripe keys

## Database Management

### View Database
```powershell
npx prisma studio
```
Opens GUI at http://localhost:5555 to view/edit data

### Reset Database
```powershell
Remove-Item prisma/dev.db
npm run db:push
npm run db:seed
```

### Add New Data
Edit `prisma/seed.ts` and run:
```powershell
npm run db:seed
```

## Common Issues & Solutions

### Issue: "Module not found"
**Solution**: 
```powershell
Remove-Item -Recurse -Force node_modules
npm install
```

### Issue: Prisma errors
**Solution**:
```powershell
npx prisma generate
npm run db:push
```

### Issue: Port 3000 already in use
**Solution**: Kill the process or use different port
```powershell
npm run dev -- -p 3001
```

### Issue: Images not loading
**Solution**: Make sure logo.png is in the public folder

## Page Routes

### Public Routes
- `/` - Home page
- `/strategies` - Investment strategies
- `/research` - ESG research
- `/insights` - Market insights
- `/pricing` - Pricing plans
- `/login` - Login page
- `/signup` - Signup page

### Protected Routes (Requires Login)
- `/dashboard` - User dashboard

### Admin Only Routes
- `/admin` - Admin dashboard

### Multi-language
All routes work with language prefix:
- `/en/pricing`
- `/es/pricing`
- `/fr/pricing`
etc.

## Testing Stripe Integration

### Test Card Numbers
- Success: `4242 4242 4242 4242`
- Declined: `4000 0000 0000 0002`
- Requires Auth: `4000 0027 6000 3184`

### Expiry Date
- Any future date (e.g., 12/34)

### CVC
- Any 3 digits (e.g., 123)

### ZIP
- Any 5 digits (e.g., 12345)

## Production Deployment

### Vercel (Recommended)

1. **Push to GitHub**:
```powershell
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Deploy on Vercel**:
   - Go to vercel.com
   - Import your GitHub repository
   - Add environment variables (from .env.local)
   - Deploy

3. **Update Environment Variables**:
   - Set `NEXTAUTH_URL` to your Vercel URL
   - Use production Stripe keys if going live

### Database for Production

For production, consider using:
- **PostgreSQL** (recommended)
- **MySQL**
- **PlanetScale**
- **Supabase**

Update `DATABASE_URL` in Prisma schema and env variables.

## Build for Production

```powershell
npm run build
npm start
```

## Customization Guide

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: "#0B3D2E",    // Your primary color
  secondary: "#1C1F26",   // Your secondary color
  accent: "#00A86B",      // Your accent color
}
```

### Add New Pages
1. Create file in `app/[locale]/yourpage/page.tsx`
2. Add translations in `messages/*.json`
3. Add navbar link in `components/Navbar.tsx`

### Modify Pricing Plans
Edit `app/[locale]/pricing/page.tsx`:
- Change prices
- Add/remove plans
- Update features

### Add Translations
Add new language:
1. Create `messages/xx.json` (xx = language code)
2. Add to `middleware.ts` locales array
3. Add to language dropdown in `components/Navbar.tsx`

## Support

If you encounter issues:
1. Check this guide
2. Review README.md
3. Check console for errors
4. Ensure all dependencies installed
5. Verify environment variables

## Next Steps

1. ✅ Install dependencies
2. ✅ Add logo to public folder
3. ✅ Initialize database
4. ✅ Start dev server
5. ✅ Test all features
6. 🔄 Customize content
7. 🔄 Deploy to production

---

Need help? Check the README.md for detailed documentation.
