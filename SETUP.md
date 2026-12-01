# Campus Connect — setup and launch

This is a responsive Next.js website for Assam University FYUGP students (Semesters 1–7). It includes a public resource catalogue, semester/type/search filters, signed PDF downloads, founder/contact sections, and a password-protected admin page for uploads and deletion.

## Before publishing

You need a Supabase project and a Vercel account. The free tiers are suitable for an initial small launch, but have usage/storage limits and can change. The site is not live until you complete the steps below.

### 1. Create Supabase backend

1. Open https://supabase.com and create a project.
2. In Project Settings → API, copy the Project URL and anon/public key.
3. Open SQL Editor → New query. Paste and run `supabase/schema.sql`.
4. In Authentication → Users, add an admin user using `campusconnect64@gmail.com` and a strong password. Confirm the user if Supabase asks you to.
5. In Authentication → Providers → Email, keep email/password sign-in enabled. For a simple launch, you may disable public sign-ups in Authentication settings; create the admin user yourself from the dashboard.

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and fill in:

- `NEXT_PUBLIC_SUPABASE_URL` — your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — your Supabase anon/public key
- `ADMIN_EMAIL` — `campusconnect64@gmail.com` (server-side deployment note below)

For the admin page's client-side email check, also add `NEXT_PUBLIC_ADMIN_EMAIL=campusconnect64@gmail.com` to `.env.local`. The supplied admin route uses this public value as an extra UI check. The SQL policies also restrict database and storage writes to this exact admin email. Keep public sign-ups disabled and only create the trusted admin account. Do not put a Supabase service-role key in this website.

### 3. Run on your laptop

Install Node.js LTS from https://nodejs.org, then open a terminal in this folder and run:

```bash
npm install
npm run dev
```

Open http://localhost:3000. Test the public home page and `/admin`.

### 4. Deploy free on Vercel

1. Create a GitHub account at https://github.com and a Vercel account at https://vercel.com.
2. Create a new GitHub repository and upload this project folder (do not upload `.env.local`).
3. In Vercel, choose Add New → Project and import the repository.
4. In Vercel Project Settings → Environment Variables, add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_ADMIN_EMAIL` with the same values as above.
5. Deploy. Vercel will provide a free `*.vercel.app` address if the name is available.

### 5. Upload resources

Visit `your-site.vercel.app/admin`, sign in with the admin email/password created in Supabase, then enter the title, subject, semester, resource type, year (for PYQs), and choose a PDF. Upload and publish. Published resources show on the home page. PDFs are stored in a private bucket and opened using time-limited signed links.

## Important notes

- This project accepts PDF uploads up to 20 MB each. Check your Supabase plan's storage and bandwidth limits before uploading large collections.
- Never share your password, OTP, Supabase service-role key, or `.env.local` file.
- The founder section currently uses a designed placeholder. Replace it with your own photograph only after you choose and provide one.
- Confirm the exact syllabus and paper details before uploading. This site does not automatically contain Assam University papers; you supply the authentic PDFs.
- Contact details displayed: 6901974682 and campusconnect64@gmail.com.
- This is a starter deployment. Before collecting accounts from students or handling sensitive data, add a privacy notice and review authentication/storage policies.
