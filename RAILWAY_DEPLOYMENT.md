# Railway Deployment Guide for CarbonReceipt

This guide explains how to deploy both the frontend and backend of CarbonReceipt to Railway.

## Prerequisites

1. Railway account (sign up at railway.app)
2. GitHub repository with your code
3. Hedera testnet account with HBAR balance
4. IPFS/Pinata API credentials

## Deployment Steps

### 1. Deploy Backend Service

1. **Connect Repository to Railway:**
   - Go to railway.app and create a new project
   - Connect your GitHub repository
   - Select "Deploy from GitHub repo"

2. **Configure Backend Service:**
   - Railway will auto-detect the Node.js backend in `/backend` folder
   - Set the root directory to `backend` in Railway dashboard
   - Or create a new service specifically for the backend

3. **Set Environment Variables:**
   ```env
   NODE_ENV=production
   PORT=3000
   HEDERA_ACCOUNT_ID=0.0.YOUR_ACCOUNT_ID
   HEDERA_PRIVATE_KEY=your_private_key_here
   HEDERA_NETWORK=testnet
   IPFS_API_KEY=your_pinata_api_key
   IPFS_API_SECRET=your_pinata_api_secret
   NFT_CONTRACT_ID=0.0.CONTRACT_ID
   TOPIC_ID=0.0.TOPIC_ID
   ```

4. **Deploy:**
   - Railway will automatically build and deploy
   - Note your backend URL: `https://your-backend-service.up.railway.app`

### 2. Deploy Frontend Service

1. **Create New Service:**
   - In the same Railway project, add a new service
   - Connect the same GitHub repository
   - Set root directory to `/` (project root)

2. **Set Environment Variables:**
   ```env
   NODE_ENV=production
   VITE_API_URL=https://your-backend-service.up.railway.app/api
   ```

3. **Deploy:**
   - Railway will build the Vite React app
   - Note your frontend URL: `https://your-frontend-service.up.railway.app`

### 3. Update CORS Configuration

After deployment, update the backend CORS configuration:

1. Go to your backend service on Railway
2. Update the environment variable or the cors configuration in `server.js`
3. Add your actual frontend Railway URL to the allowed origins

## Service Configuration Files

### Backend (`/backend/railway.json`)
```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "numReplicas": 1,
    "sleepApplication": false,
    "restartPolicyType": "ON_FAILURE"
  }
}
```

### Frontend (`/railway.json`)
```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "numReplicas": 1,
    "sleepApplication": false,
    "restartPolicyType": "ON_FAILURE"
  }
}
```

## Build Commands

### Backend
- **Build Command:** `npm install` (automatic)
- **Start Command:** `npm start`

### Frontend
- **Build Command:** `npm run build`
- **Start Command:** `npm run railway:start`

## Environment Variables Reference

### Backend Required Variables
- `HEDERA_ACCOUNT_ID`: Your Hedera account ID
- `HEDERA_PRIVATE_KEY`: Your Hedera private key
- `HEDERA_NETWORK`: `testnet` or `mainnet`
- `IPFS_API_KEY`: Pinata API key for IPFS storage
- `IPFS_API_SECRET`: Pinata API secret
- `NFT_CONTRACT_ID`: Deployed smart contract ID
- `TOPIC_ID`: Hedera Consensus Service topic ID

### Frontend Required Variables
- `VITE_API_URL`: Backend API URL (set to Railway backend URL)

## Troubleshooting

### Common Issues

1. **CORS Errors:**
   - Ensure frontend URL is added to backend CORS configuration
   - Check that environment variables are set correctly

2. **Build Failures:**
   - Verify all dependencies are in package.json
   - Check Node.js version compatibility

3. **Environment Variables:**
   - Double-check all required variables are set
   - Ensure no trailing spaces in variable values

### Health Checks

**Backend Health Check:**
```bash
curl https://your-backend-service.up.railway.app/health
```

**Frontend Health Check:**
- Visit your frontend URL in browser
- Check browser console for any API connection errors

## Custom Domain (Optional)

1. In Railway dashboard, go to your frontend service
2. Click on "Settings" → "Domains"
3. Add your custom domain
4. Update DNS records as instructed
5. Update CORS configuration in backend if needed

## Monitoring

Railway provides built-in monitoring:
- Service logs in the Railway dashboard
- Metrics and resource usage
- Deployment history and rollback options

## Cost Optimization

- Railway charges based on resource usage
- Both services can use the free tier limits initially
- Monitor resource usage in Railway dashboard
- Consider optimizing for production workloads

## Security Best Practices

1. **Environment Variables:**
   - Never commit sensitive data to git
   - Use Railway's environment variable system
   - Rotate keys regularly

2. **Network Security:**
   - Configure CORS properly
   - Use HTTPS in production
   - Validate all inputs

3. **Hedera Best Practices:**
   - Use testnet for development
   - Monitor HBAR usage
   - Implement proper error handling

## Support

- Railway Documentation: https://docs.railway.app/
- Railway Discord: https://discord.gg/railway
- Hedera Documentation: https://docs.hedera.com/
