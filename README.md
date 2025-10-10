# Imperial Wire & Cable - CMS Backend

Strapi CMS backend for imperialwire.com, deployed to Strapi Cloud.

## Project Structure

```
imperial-wire-cable-cms/
├── config/                      # Strapi configuration
│   ├── admin.ts                # Admin panel settings
│   ├── api.ts                  # API settings
│   ├── database.ts             # Database configuration
│   ├── middlewares.ts          # Middleware configuration
│   ├── plugins.ts              # Plugin configuration
│   └── server.ts               # Server settings
├── src/
│   ├── api/                    # Your content types (created via admin panel)
│   │   └── [content-type]/    # e.g., article/, product/, page/
│   │       ├── content-types/  # Schema definitions
│   │       ├── controllers/    # API controllers
│   │       ├── routes/         # API routes
│   │       └── services/       # Business logic
│   ├── extensions/             # Core extensions
│   ├── admin/                  # Admin panel customizations
│   └── index.ts                # Application entry point
├── database/
│   └── migrations/             # Database migration files
├── public/                     # Static files
│   ├── uploads/                # User uploaded files
│   └── robots.txt
├── .tmp/                       # Temporary files (gitignored)
│   └── data.db                # Local SQLite database
├── .env                        # Environment variables (gitignored)
├── .env.example                # Environment template
└── package.json
```

## Environment Variables

`.env` file (create from `.env.example`):

```env
HOST=0.0.0.0
PORT=1337
APP_KEYS="toBeModified1,toBeModified2"
API_TOKEN_SALT=tobemodified
ADMIN_JWT_SECRET=tobemodified
TRANSFER_TOKEN_SALT=tobemodified
JWT_SECRET=tobemodified
ENCRYPTION_KEY=tobemodified
```

## Available Commands

```bash
# Start development server (admin panel editable)
npm run develop

# Start production server (read-only admin)
npm run start

# Build admin panel for production
npm run build

# Open Strapi console
npm run console

# Deploy to Strapi Cloud
npm run deploy

# Display all Strapi commands
npm run strapi
```

## Local Development Workflow

### 1. First Time Setup

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm run develop
```

### 2. Create Admin Account
- Visit http://localhost:1337/admin
- Create your first administrator account

### 3. Create Content Types
- Go to **Content-Type Builder**
- Create your content types (e.g., Article, Product, Page)
- Add fields to each content type
- Save and wait for server restart

### 4. Configure Permissions
- Go to **Settings → Roles → Public**
- Enable permissions for your content types:
  - ✅ `find` - List all entries
  - ✅ `findOne` - Get single entry
  - ❌ `create/update/delete` - Keep disabled for public

### 5. Add Content
- Go to **Content Manager**
- Create test content for local development

### 6. Commit Schema Changes
```bash
git add src/api/
git commit -m "Add [content-type] content type"
git push
```

## Database

### Local Development
- **Type**: SQLite
- **Location**: `.tmp/data.db`
- **Purpose**: Local testing only
- **Syncs**: ❌ No (gitignored)

### Production (Strapi Cloud)
- **Type**: PostgreSQL
- **Managed by**: Strapi Cloud
- **Purpose**: Production data
- **Syncs**: ❌ No (separate database)

### Important Notes
- Content types (schema) sync via Git
- Actual content does NOT sync between environments
- You'll need to recreate content in production

## Content Transfer

To move content from local → production:

### Option 1: Manual Entry
Re-create content in production admin panel

### Option 2: Data Transfer Token
1. **Production**: Settings → Transfer Tokens → Create token
2. **Local**: Run transfer command with token
3. Follow Strapi transfer documentation

### Option 3: Import/Export Plugin
Install and use community import/export plugins from marketplace

## API Access

### Public Endpoints (No Token Required)
```bash
# List all articles
GET http://localhost:1337/api/articles

# Get single article
GET http://localhost:1337/api/articles/1

# With relations populated
GET http://localhost:1337/api/articles?populate=*
```

### Authenticated Endpoints (Token Required)
1. **Settings → API Tokens → Create new**
2. Choose permissions (Full access or Custom)
3. Copy token
4. Use in requests:
```bash
curl http://localhost:1337/api/articles \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Deployment to Strapi Cloud

### Automatic Deployment
1. Push changes to GitHub
2. Strapi Cloud automatically builds and deploys
3. Monitor deployment in Strapi Cloud dashboard

### Manual Deployment Trigger
```bash
npm run deploy
```

## Project URLs

- **Local Admin**: http://localhost:1337/admin
- **Local API**: http://localhost:1337/api
- **Production Admin**: https://rational-ants-0cfeb91b41.strapiapp.com/admin
- **Production API**: https://rational-ants-0cfeb91b41.strapiapp.com/api

## Common Tasks

### Add a New Content Type
1. Start local Strapi: `npm run develop`
2. Open admin panel: http://localhost:1337/admin
3. Content-Type Builder → Create new collection type
4. Add fields
5. Save (server restarts automatically)
6. Configure permissions (Settings → Roles → Public)
7. Commit and push: `git add src/api/ && git commit && git push`

### Update Existing Content Type
1. Start local Strapi: `npm run develop`
2. Content-Type Builder → Select content type
3. Modify fields
4. Save
5. Commit and push changes

### View API Documentation
1. Settings → Global settings → API Documentation
2. Enable documentation plugin
3. Visit `/documentation` endpoint

## Troubleshooting

### Server won't start
```bash
# Clear cache and restart
rm -rf .cache build
npm run develop
```

### Database locked error
```bash
# Stop all Strapi processes
pkill -f strapi
npm run develop
```

### Missing dependencies
```bash
npm install
```

## Related Repositories

- **Frontend**: [imperial-wire-cable](https://github.com/YOUR_USERNAME/imperial-wire-cable)

## Tech Stack

- **CMS**: Strapi 5
- **Language**: TypeScript
- **Local Database**: SQLite
- **Production Database**: PostgreSQL (Strapi Cloud)
- **Hosting**: Strapi Cloud

## Resources

- [Strapi Documentation](https://docs.strapi.io)
- [Strapi Cloud](https://cloud.strapi.io)
- [Content Type Builder Guide](https://docs.strapi.io/user-docs/content-type-builder)
- [API Documentation](https://docs.strapi.io/dev-docs/api/rest)