# PathFinder AI — Deployment Guide

## Prerequisites

- Node.js 20+
- MongoDB Atlas account (free M0 tier works)
- Git repository (GitHub recommended)
- Accounts on deployment platforms (all have free tiers):
  - [Vercel](https://vercel.com) — Frontend
  - [Render](https://render.com) — Backend

---

## 1. MongoDB Atlas Setup

### Create Cluster

1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Create a free M0 cluster
3. Choose a region close to your backend deployment
4. Create a database user (note the username and password)
5. Under **Network Access**, add `0.0.0.0/0` to allow connections from any IP (required for cloud deployment)
6. Under **Database**, click **Connect** → **Connect your application**
7. Copy the connection string

Your `MONGODB_URI` will look like:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/pathfinder?retryWrites=true&w=majority
```

### Seed Production Database

```bash
# Set your production MongoDB URI
export MONGODB_URI="mongodb+srv://..."

# Run seed from your local machine
npm run seed
```

---

## 2. Backend Deployment (Render)

### Setup

1. Push your code to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com)
3. Click **New** → **Web Service**
4. Connect your GitHub repository
5. Configure:

| Setting | Value |
|---|---|
| **Name** | pathfinder-api |
| **Region** | Oregon (US West) or closest to your Atlas cluster |
| **Branch** | main |
| **Root Directory** | server |
| **Runtime** | Node |
| **Build Command** | `npm install && npm run build` |
| **Start Command** | `npm start` |
| **Plan** | Free |

### Environment Variables

Add these in the Render dashboard under **Environment**:

```
NODE_ENV=production
PORT=10000
MONGODB_URI=mongodb+srv://...
MONGODB_DATABASE=pathfinder
JWT_ACCESS_SECRET=<generate-random-64-char-string>
JWT_REFRESH_SECRET=<generate-different-random-64-char-string>
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
BCRYPT_SALT_ROUNDS=12
CORS_ORIGIN=https://your-app.vercel.app
AI_PROVIDER=builtin
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
LOG_LEVEL=info
```

> **Important**: Generate strong random secrets. You can use:
> ```bash
> node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
> ```

### Verify

After deployment, check: `https://pathfinder-api.onrender.com/api/health`

> **Note**: Render free tier services spin down after 15 minutes of inactivity. First request after spin-down takes ~30 seconds.

---

## 3. Frontend Deployment (Vercel)

### Setup

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **New Project**
3. Import your GitHub repository
4. Configure:

| Setting | Value |
|---|---|
| **Framework Preset** | Vite |
| **Root Directory** | client |
| **Build Command** | `npm run build` |
| **Output Directory** | dist |

### Environment Variables

Add in Vercel project settings:

```
VITE_API_BASE_URL=https://pathfinder-api.onrender.com/api
VITE_APP_NAME=PathFinder AI
```

### Verify

Visit your Vercel deployment URL. The app should load and be functional.

---

## 4. Post-Deployment Checklist

- [ ] MongoDB Atlas cluster is running
- [ ] Database is seeded with initial data
- [ ] Backend health check responds at `/api/health`
- [ ] Frontend loads without errors
- [ ] Registration flow works
- [ ] Login flow works and returns JWT
- [ ] CORS is configured correctly (no CORS errors in browser console)
- [ ] Environment variables are set (not hardcoded)
- [ ] No credentials exposed in frontend code

---

## 5. Alternative Deployment Options

### Backend Alternatives

**Railway**
- Similar to Render but with different free tier limits
- Set the same environment variables
- Use `server` as the root directory

**Fly.io**
- Add a `Dockerfile` for containerized deployment
- Good for low-latency global distribution

### Frontend Alternatives

**Netlify**
- Similar to Vercel
- Set `client` as base directory
- Build command: `npm run build`
- Publish directory: `dist`

---

## 6. Docker (Local Development / Self-Hosted)

### docker-compose.yml (included in project root)

```bash
# Start MongoDB
docker-compose up -d

# Seed
npm run seed

# Start app
npm run dev
```

For production Docker deployment, create a multi-stage Dockerfile (not included in prototype).

---

## 7. Monitoring & Maintenance

### Logs
- **Render**: View logs in the Render dashboard
- **MongoDB Atlas**: Monitor under the **Metrics** tab
- **Application**: Winston logs are written to stdout

### Database Maintenance
- MongoDB Atlas handles backups automatically (on paid tiers)
- Monitor database size under Atlas **Metrics**
- Free M0 tier: 512MB storage limit

### Scaling
- **Backend**: Upgrade Render plan for more instances
- **Database**: Upgrade Atlas tier for more storage/connections
- **Frontend**: Vercel auto-scales on all plans

---

## Environment Variable Reference

| Variable | Required | Default | Description |
|---|---|---|---|
| `NODE_ENV` | Yes | development | Environment mode |
| `PORT` | Yes | 5000 | Server port |
| `MONGODB_URI` | **Yes** | — | MongoDB connection string |
| `MONGODB_DATABASE` | Yes | pathfinder | Database name |
| `JWT_ACCESS_SECRET` | **Yes** | — | Access token signing secret |
| `JWT_REFRESH_SECRET` | **Yes** | — | Refresh token signing secret |
| `JWT_ACCESS_EXPIRY` | No | 15m | Access token lifetime |
| `JWT_REFRESH_EXPIRY` | No | 7d | Refresh token lifetime |
| `BCRYPT_SALT_ROUNDS` | No | 12 | Password hash rounds |
| `CORS_ORIGIN` | **Yes** | — | Frontend origin URL |
| `AI_PROVIDER` | No | builtin | AI provider (builtin/openai/custom) |
| `OPENAI_API_KEY` | No | — | OpenAI API key (if AI_PROVIDER=openai) |
| `RATE_LIMIT_WINDOW_MS` | No | 900000 | Rate limit window (ms) |
| `RATE_LIMIT_MAX_REQUESTS` | No | 100 | Max requests per window |
| `LOG_LEVEL` | No | info | Logging level |
| `VITE_API_BASE_URL` | **Yes** | /api | Backend API URL (frontend) |
| `VITE_APP_NAME` | No | PathFinder AI | App display name (frontend) |
