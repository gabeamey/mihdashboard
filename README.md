# MIH Dashboard

A production-ready, invite-only teacher portal built with Next.js 14+, Supabase Auth, and Notion API integration.

## Features

- ✅ **Invite-only access**: Only users in the allowed list can log in
- ✅ **Supabase Authentication**: Secure email/password authentication
- ✅ **Protected Routes**: Automatic redirect for unauthenticated users
- ✅ **Notion Integration**: Display Notion page content on the dashboard
- ✅ **Server Components**: Optimized performance with Next.js App Router
- ✅ **TypeScript**: Full type safety throughout the application
- ✅ **Tailwind CSS**: Modern, responsive styling
- ✅ **Production-ready**: Configured for Vercel deployment

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Authentication**: Supabase Auth
- **Database**: Supabase PostgreSQL
- **Content**: Notion API
- **Styling**: Tailwind CSS
- **Deployment**: Vercel

## Prerequisites

- Node.js 18+ installed
- A Supabase account
- A Notion account with API access
- (Optional) A custom domain for deployment

---

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
git clone <your-repo-url>
cd mihdashboard
npm install
```

### 2. Set Up Supabase

#### Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Fill in:
   - **Name**: MIH Dashboard
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose closest to your users
4. Wait for the project to be created (~2 minutes)

#### Get Your Supabase Credentials

1. In your Supabase project, go to **Settings** → **API**
2. Copy the following values:
   - **Project URL**: `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key: `SUPABASE_SERVICE_ROLE_KEY` (⚠️ Keep this secret!)

#### Create the Database Table

1. In Supabase, go to **SQL Editor**
2. Click "New Query"
3. Paste the contents of `supabase/migrations/001_create_allowed_users.sql`
4. Click "Run" to execute the migration

Alternatively, if you have the Supabase CLI installed:

```bash
supabase db push
```

### 3. Set Up Notion Integration

#### Create a Notion Integration

1. Go to [notion.so/my-integrations](https://www.notion.so/my-integrations)
2. Click "+ New integration"
3. Fill in:
   - **Name**: MIH Dashboard
   - **Associated workspace**: Choose your workspace
   - **Type**: Internal integration
4. Click "Submit"
5. **Copy the "Internal Integration Token"** - this is your `NOTION_TOKEN`

#### Share a Notion Page with Your Integration

1. Create or open the Notion page you want to display in the dashboard
2. Click "Share" in the top-right corner
3. Click "Invite"
4. Search for and select your integration (e.g., "MIH Dashboard")
5. Click "Invite"

#### Get the Page ID

The Page ID is in the URL of your Notion page:

```
https://notion.so/My-Page-Title-abc123def456?v=...
                                ^^^^^^^^^^^^
                                This is your PAGE_ID
```

Copy the page ID (the part after the title and before the `?`).

### 4. Configure Environment Variables

1. Copy the example environment file:

```bash
cp .env.example .env.local
```

2. Edit `.env.local` and fill in your values:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...

# Notion Configuration
NOTION_TOKEN=secret_xxxxx
NOTION_PAGE_ID=abc123def456
```

⚠️ **Security Note**: Never commit `.env.local` to version control. It's already in `.gitignore`.

### 5. Add Allowed Users

Before anyone can log in, you need to add their email to the allowed list:

```bash
# Add a user
npm run add-user teacher@example.com

# List all allowed users
npm run list-users

# Remove a user
npm run remove-user teacher@example.com
```

### 6. Create User Accounts in Supabase

After adding emails to the allowed list, users need to create accounts:

**Option 1: Users sign up themselves**
1. Users go to your login page
2. If their email is allowed, they can create an account

**Option 2: Admin creates accounts**
1. Go to Supabase Dashboard → **Authentication** → **Users**
2. Click "Add User"
3. Enter the email (must be in allowed_users table)
4. Set a temporary password
5. Send credentials to the user securely

### 7. Run Locally

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

The app will:
- Redirect to `/login` if not authenticated
- Show "Access Not Granted" if email is not in allowed list
- Redirect to `/dashboard` after successful login

---

## Deployment to Vercel

### Deploy the Application

1. Push your code to GitHub (make sure `.env.local` is NOT committed)

2. Go to [vercel.com](https://vercel.com) and sign in

3. Click "Add New Project"

4. Import your GitHub repository

5. Configure the project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./`
   - **Build Command**: `next build`
   - **Output Directory**: `.next`

6. Add environment variables in Vercel:
   - Click "Environment Variables"
   - Add each variable from your `.env.local`:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `SUPABASE_SERVICE_ROLE_KEY`
     - `NOTION_TOKEN`
     - `NOTION_PAGE_ID`
   - Set environment to "Production" (and optionally Preview/Development)

7. Click "Deploy"

### Add Custom Domain (MIHdashboard.com)

#### Configure DNS

1. Go to your domain registrar (e.g., GoDaddy, Namecheap, Cloudflare)

2. Add the following DNS records:

**For apex domain (mihdashboard.com):**
```
Type: A
Name: @
Value: 76.76.21.21
```

**For www subdomain:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

#### Add Domain in Vercel

1. In your Vercel project, go to **Settings** → **Domains**

2. Click "Add Domain"

3. Enter `mihdashboard.com`

4. Vercel will verify DNS configuration (may take a few minutes)

5. Once verified, Vercel automatically provisions SSL certificate

6. Optionally add `www.mihdashboard.com` and set up redirect

Your app is now live at https://mihdashboard.com! 🎉

---

## Project Structure

```
mihdashboard/
├── app/
│   ├── dashboard/          # Protected dashboard route
│   │   ├── actions.ts      # Server actions (sign out)
│   │   └── page.tsx        # Dashboard page with Notion content
│   ├── login/              # Login page
│   │   ├── actions.ts      # Server actions (login)
│   │   └── page.tsx        # Login form
│   ├── access-denied/      # Access denied page
│   │   └── page.tsx
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home (redirects to login/dashboard)
├── lib/
│   ├── auth/
│   │   └── check-access.ts # Check if email is allowed
│   ├── notion/
│   │   └── get-page-content.ts # Fetch Notion page
│   └── supabase/
│       ├── client.ts       # Client-side Supabase client
│       ├── server.ts       # Server-side Supabase client
│       └── middleware.ts   # Auth middleware helper
├── scripts/
│   └── manage-users.ts     # User management CLI
├── supabase/
│   └── migrations/
│       └── 001_create_allowed_users.sql
├── middleware.ts           # Next.js middleware (auth protection)
├── .env.example            # Environment variables template
└── .env.local              # Your local environment variables
```

---

## User Management

### Add Users

```bash
npm run add-user teacher@school.edu
```

### List All Allowed Users

```bash
npm run list-users
```

### Remove Users

```bash
npm run remove-user teacher@school.edu
```

---

## Security Best Practices

✅ **Implemented:**
- Service role key is server-side only (never exposed to client)
- Row Level Security (RLS) enabled on `allowed_users` table
- Email verification on login
- Protected routes with middleware
- Environment variables properly separated

⚠️ **Additional Recommendations:**
- Enable email confirmation in Supabase Auth settings
- Set up rate limiting for login attempts
- Enable 2FA for Supabase admin account
- Regularly audit allowed users list
- Monitor Supabase logs for suspicious activity

---

## Troubleshooting

### "Access Not Granted" Error

**Cause**: User's email is not in the `allowed_users` table

**Solution**:
```bash
npm run add-user user@example.com
```

### "Error Loading Content" on Dashboard

**Possible causes**:

1. **Invalid Notion Token**
   - Verify `NOTION_TOKEN` in `.env.local`
   - Regenerate token at notion.so/my-integrations

2. **Invalid Page ID**
   - Check `NOTION_PAGE_ID` is correct
   - Format: just the alphanumeric part from URL

3. **Integration Not Shared with Page**
   - Go to Notion page → Share → Invite your integration

### Cannot Sign In with Valid Credentials

**Possible causes**:

1. **Email not in Supabase Auth**
   - User needs to create account in Supabase
   - Or admin creates it via Supabase Dashboard

2. **Email not in allowed_users**
   - Run `npm run add-user <email>`

### Middleware Redirect Loop

**Cause**: Middleware configuration issue

**Solution**:
- Check `middleware.ts` config matches the code
- Ensure `.env.local` has correct Supabase credentials
- Clear browser cache and cookies

---

## Performance Optimizations

This application is built with performance in mind:

- ✅ **Server Components**: Default to server components for better performance
- ✅ **React Cache**: Notion API calls are cached per request
- ✅ **Static Generation**: Login and access-denied pages are static
- ✅ **Middleware**: Authentication check happens at the edge
- ✅ **No Client-Side Auth**: Reduces bundle size and improves security

### Monitoring

Consider adding:
- Vercel Analytics for performance monitoring
- Sentry for error tracking
- Supabase logs for auth monitoring

---

## Development

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
npm start
```

### Lint Code

```bash
npm run lint
```

---

## Support

For issues or questions:
1. Check the Troubleshooting section above
2. Review Supabase logs in the Dashboard
3. Check Vercel deployment logs
4. Verify environment variables are set correctly

---

## License

MIT License - feel free to use this for your own projects!

---

## Next Steps

After deployment, consider:
- [ ] Enable email confirmation in Supabase
- [ ] Add password reset functionality
- [ ] Customize the Notion page content
- [ ] Add more dashboard features (analytics, charts, etc.)
- [ ] Set up automated backups for Supabase
- [ ] Configure custom SMTP for transactional emails
- [ ] Add user roles (admin, teacher, etc.)
- [ ] Implement audit logs
