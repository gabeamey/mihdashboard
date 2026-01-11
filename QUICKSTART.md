# Quick Start Guide

Get MIH Dashboard running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier works)
- A Notion account

## Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) → Create New Project
2. Copy your credentials from Settings → API:
   - Project URL
   - anon public key
   - service_role key (⚠️ keep secret!)

3. Run the database migration:
   - Go to SQL Editor in Supabase
   - Paste contents of `supabase/migrations/001_create_allowed_users.sql`
   - Click "Run"

### 3. Set Up Notion

1. Go to [notion.so/my-integrations](https://www.notion.so/my-integrations)
2. Create a new integration → Copy the token
3. Create/open a Notion page → Share with your integration
4. Copy the page ID from the URL:
   ```
   notion.so/Page-Title-abc123def456
                         ^^^^^^^^^^^^
   ```

### 4. Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local` with your values:
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
NOTION_TOKEN=secret_...
NOTION_PAGE_ID=abc123...
```

### 5. Add Your Email

```bash
npm run add-user your@email.com
```

### 6. Create User Account

**Option A**: In Supabase Dashboard
- Go to Authentication → Users → Add User
- Enter your email + password

**Option B**: Sign up flow (if enabled)
- Run the app and sign up with your email

### 7. Run the App

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## Troubleshooting

**Cannot login?**
1. Check your email is in allowed_users: `npm run list-users`
2. Verify user exists in Supabase Auth dashboard

**"Error Loading Content"?**
1. Check NOTION_TOKEN is correct
2. Verify page is shared with integration
3. Confirm NOTION_PAGE_ID is valid

**Still stuck?**
See the full [README.md](./README.md) for detailed instructions.

---

## Next Steps

- [x] App is running locally ✅
- [ ] Customize the Notion page content
- [ ] Deploy to Vercel ([README.md](./README.md#deployment-to-vercel))
- [ ] Add custom domain
- [ ] Invite more users

Happy teaching! 🎓
