# DEPLOYMENT GUIDE

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Database seeded with admin user
- [ ] Logo added to public folder
- [ ] Tested locally
- [ ] Production Stripe keys ready (if going live)
- [ ] Domain name ready (if using custom domain)

## Deployment Options

### 1. Vercel (Recommended) ⭐

**Pros**: Optimized for Next.js, automatic deployments, free SSL, serverless

**Steps**:

1. **Push Code to GitHub**
```powershell
git init
git add .
git commit -m "Initial commit - ESGAM Platform"
git branch -M main
git remote add origin https://github.com/yourusername/esgam.git
git push -u origin main
```

2. **Deploy on Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Framework Preset: Next.js (auto-detected)
   - Configure environment variables:

```env
DATABASE_URL=file:./dev.db
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=generate-a-secure-random-string-here
STRIPE_PUBLIC_KEY=your_stripe_publishable_key_here
STRIPE_SECRET_KEY=your_stripe_secret_key_here
```

3. **Click Deploy**

4. **After Deployment**
   - Visit your deployed URL
   - Test all functionality
   - Update Stripe redirect URLs in dashboard

**Database Note**: SQLite works on Vercel but consider upgrading to PostgreSQL for production.

### 2. Netlify

**Steps**:

1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Add environment variables
5. Deploy

### 3. Railway

**Pros**: Built-in PostgreSQL database, easy setup

**Steps**:

1. Visit [railway.app](https://railway.app)
2. Create new project from GitHub
3. Add PostgreSQL database (Railway provides)
4. Update DATABASE_URL to PostgreSQL connection string
5. Add other environment variables
6. Deploy

**Update Prisma for PostgreSQL**:
```prisma
datasource db {
  provider = "postgresql"  // Change from sqlite
  url      = env("DATABASE_URL")
}
```

Run migrations:
```powershell
npx prisma migrate dev --name init
npm run db:seed
```

### 4. AWS Amplify

**Steps**:

1. Visit AWS Amplify Console
2. Connect GitHub repository
3. Build settings (auto-detected)
4. Add environment variables
5. Deploy

### 5. DigitalOcean App Platform

**Steps**:

1. Create new app from GitHub
2. Select Node.js environment
3. Build command: `npm run build`
4. Run command: `npm start`
5. Add environment variables
6. Deploy

### 6. Self-Hosted (VPS)

**Requirements**: Ubuntu/Debian server with Node.js

**Steps**:

1. **SSH into server**
```bash
ssh user@your-server-ip
```

2. **Install Node.js**
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

3. **Clone repository**
```bash
git clone https://github.com/yourusername/esgam.git
cd esgam
```

4. **Install dependencies**
```bash
npm install
```

5. **Set up environment**
```bash
nano .env.local
# Add all environment variables
```

6. **Build application**
```bash
npm run build
```

7. **Set up PM2 for process management**
```bash
npm install -g pm2
pm2 start npm --name "esgam" -- start
pm2 save
pm2 startup
```

8. **Set up Nginx reverse proxy**
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

9. **Set up SSL with Let's Encrypt**
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

## Production Database Options

### PostgreSQL (Recommended)

**Providers**:
- **Supabase** (Free tier available)
- **Neon** (Free tier available)
- **PlanetScale** (Free tier available)
- **Railway** (Includes database)
- **AWS RDS**
- **DigitalOcean Managed DB**

**Setup with Supabase**:

1. Create project on [supabase.com](https://supabase.com)
2. Get connection string from Settings > Database
3. Update `.env`:
```env
DATABASE_URL="postgresql://user:password@host:5432/database?schema=public"
```

4. Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

5. Run migrations:
```powershell
npx prisma migrate dev --name init
npx prisma generate
npm run db:seed
```

### MySQL

Update schema:
```prisma
datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}
```

## Environment Variables for Production

Generate secure secrets:

```powershell
# Generate NEXTAUTH_SECRET (Windows PowerShell)
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 32 | % {[char]$_})
```

**Production .env**:
```env
# Database
DATABASE_URL="your-production-database-url"

# Auth
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="generated-secure-random-string-min-32-chars"

# Stripe (LIVE keys for production)
STRIPE_PUBLIC_KEY="pk_live_your-live-key"
STRIPE_SECRET_KEY="sk_live_your-live-key"
```

## Post-Deployment Steps

### 1. Update Stripe Redirect URLs

In Stripe Dashboard:
- Success URL: `https://your-domain.com/dashboard?success=true`
- Cancel URL: `https://your-domain.com/pricing?canceled=true`

### 2. Configure Stripe Webhooks

1. Go to Stripe Dashboard > Developers > Webhooks
2. Add endpoint: `https://your-domain.com/api/webhook/stripe`
3. Select events:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
4. Get webhook signing secret
5. Add to environment: `STRIPE_WEBHOOK_SECRET`

### 3. Set Up Domain

1. Add custom domain in your hosting platform
2. Update DNS records:
   - A record pointing to server IP
   - Or CNAME to hosting platform
3. Wait for DNS propagation (can take 24-48 hours)

### 4. Enable SSL

- Vercel/Netlify: Automatic
- Self-hosted: Use Let's Encrypt (certbot)

### 5. Set Up Monitoring

**Vercel Analytics** (if on Vercel):
```bash
npm install @vercel/analytics
```

**Sentry** (Error tracking):
```bash
npm install @sentry/nextjs
```

### 6. Backup Strategy

Set up automated database backups:
- Vercel Postgres: Built-in
- Self-hosted: Use cron jobs with `pg_dump`
- Railway: Automatic backups

### 7. Security Headers

Already configured in Next.js, but verify:
- HTTPS only
- Secure cookies
- CORS properly configured

## Testing Production Deployment

1. **Functionality Test**:
   - [ ] Home page loads
   - [ ] All routes accessible
   - [ ] Language switching works
   - [ ] Login/Signup functional
   - [ ] Dashboard loads after login
   - [ ] Admin dashboard (admin only)
   - [ ] Stripe checkout works

2. **Performance Test**:
   - [ ] Page load speed < 3s
   - [ ] Images optimized
   - [ ] No console errors

3. **Security Test**:
   - [ ] HTTPS enabled
   - [ ] Protected routes blocked
   - [ ] Admin routes restricted
   - [ ] No exposed secrets

4. **Mobile Test**:
   - [ ] Responsive on mobile
   - [ ] Touch targets adequate
   - [ ] Forms usable

## Rollback Plan

If deployment fails:

1. **Revert Code**:
```bash
git revert HEAD
git push
```

2. **Restore Database**:
Use your backup to restore data

3. **Check Logs**:
- Vercel: Dashboard > Logs
- Railway: Deployment logs
- Self-hosted: `pm2 logs`

## Cost Estimates

### Free Tier Deployment
- Vercel: Free for hobby projects
- Supabase: Free tier (500MB database)
- Stripe: No monthly fees, per-transaction only

**Total**: $0/month (until you scale)

### Small Business
- Vercel Pro: $20/month
- Supabase Pro: $25/month
- Domain: $12/year

**Total**: ~$45/month

### Enterprise
- Custom hosting
- Dedicated database
- CDN
- Monitoring tools

**Total**: $200-500+/month

## Go Live Checklist

- [ ] Code tested thoroughly
- [ ] Production database configured
- [ ] Environment variables set
- [ ] Stripe live keys configured
- [ ] Domain configured
- [ ] SSL enabled
- [ ] Admin user created in production
- [ ] Backup strategy in place
- [ ] Monitoring set up
- [ ] Error tracking enabled
- [ ] Terms & Privacy pages updated
- [ ] Contact information correct
- [ ] Social media metadata configured

## Support & Maintenance

### Regular Tasks
1. Monitor error logs weekly
2. Check database backups
3. Update dependencies monthly
4. Review Stripe transactions
5. Monitor user feedback

### Updates
```powershell
npm update
npm audit fix
```

### Scaling Considerations
- Add Redis for session storage
- Implement CDN for static assets
- Use database read replicas
- Add load balancing
- Implement caching strategy

---

🚀 **Ready to deploy!** Choose your hosting platform and follow the steps above.

For urgent issues: Check logs first, then review this guide.
