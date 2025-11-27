# Test IPFS React App

A simple React TypeScript application with Hello World and custom greeting functionality.

## Features

- 🎨 Beautiful gradient UI with greeting functionality
- 📦 TypeScript support

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### 3. Build for Production

```bash
npm run build
```

## IPFS Deployment Architecture

### Current Flow: Automated Deployment

```
┌─────────────────────────────────────────────────────────────────────┐
│                         DEPLOYMENT FLOW                              │
└─────────────────────────────────────────────────────────────────────┘

Developer                GitHub Actions              IPFS Network
    │                           │                          │
    │  1. Push to main          │                          │
    │──────────────────────────>│                          │
    │                           │                          │
    │                           │  2. Build React App      │
    │                           │     (npm run build)      │
    │                           │                          │
    │                           │  3. Create CAR File      │
    │                           │     (ipfs-car pack)      │
    │                           │     → Root CID           │
    │                           │                          │
    │                           │  4. Upload to Pinata     │
    │                           │─────────────────────────>│
    │                           │     (.car() method)      │
    │                           │                          │
    │                           │  5. Update Cloudflare    │
    │                           │     DNS (DNSLink)        │
    │                           │     _dnslink.domain.com  │
    │                           │     = dnslink=/ipfs/CID  │
    │                           │                          │
    │  6. Deployment Complete!  │                          │
    │<──────────────────────────│                          │
    │                           │                          │
    
Users Access Via:
  → https://somerandomweb.space.ipfs.dweb.link/  (DNSLink)
  → https://dweb.link/ipfs/[CID]/                (Direct CID)
```

### Future Architecture: AI-Powered Customization

```
┌─────────────────────────────────────────────────────────────────────┐
│              AI CUSTOMIZATION FLOW (Requires Backend)                │
└─────────────────────────────────────────────────────────────────────┘

End User              Serverless Backend       GitHub Actions
    │                        │                        │
    │  1. "Change style      │                        │
    │     to dark mode"      │                        │
    │───────────────────────>│                        │
    │                        │                        │
    │                        │  2. Trigger Workflow   │
    │                        │     (GitHub API)       │
    │                        │     + Pass prompt      │
    │                        │───────────────────────>│
    │                        │                        │
    │                        │                        │  3. Call OpenAI API
    │                        │                        │     (stored in secrets)
    │                        │                        │
    │                        │                        │  4. Modify App.css
    │                        │                        │     with AI changes
    │                        │                        │
    │                        │                        │  5. Commit changes
    │                        │                        │
    │                        │                        │  6. Build → CAR
    │                        │                        │     → Upload → DNS
    │                        │                        │
    │  7. Site updated!      │                        │
    │<───────────────────────┤<───────────────────────│
    │                        │                        │

Required Components:
  • Serverless Function (Vercel/Cloudflare Workers) - FREE
  • GitHub PAT (Personal Access Token) - to trigger workflows
  • OpenAI API Key (in GitHub Secrets)
```

### System Components

```
┌──────────────────────────────────────────────────────────────────┐
│                       COMPONENT DIAGRAM                           │
└──────────────────────────────────────────────────────────────────┘

testIPFS/                    ipfs-deployment-tools/
├── src/                     ├── deploy-car.js
│   ├── App.tsx              ├── deploy-simple.js
│   └── App.css              └── (other scripts)
├── constants.ts             
├── .github/workflows/       External Services:
│   └── deploy-to-ipfs.yml   ├── Pinata (IPFS Storage)
└── build/                   ├── Cloudflare (DNS)
    └── [compiled files]     └── dweb.link (Gateway)

Storage:                     Access:
Pinata → IPFS Network → Gateways → End Users
         (distributed)   (dweb.link)
```

### Automated GitHub Actions

This project deploys automatically to IPFS via GitHub Actions on every push to `main`.

**Configuration:**
- Domain settings: `constants.ts`
- Workflow: `.github/workflows/deploy-to-ipfs.yml`

**Required GitHub Secrets (only 2!):**
- `PINATA_JWT` - Pinata API token (for CAR file uploads)
- `CLOUDFLARE_API_TOKEN` - Cloudflare API token (for automatic DNS updates)

**Configuration:**
- Domain: Edit `constants.js` to change your domain
- Zone ID: Automatically looked up from Cloudflare API
- Gateway: Uses `dweb.link` (most reliable for CAR files)

**Deployment Process:**
1. ✅ Build React app
2. ✅ Create CAR file (Content Addressed Archive)
3. ✅ Upload to Pinata (IPFS pinning service)
4. ✅ Update Cloudflare DNSLink TXT record
5. ✅ Site accessible at multiple gateways

**After deployment, your site is accessible at:**
- Primary: `https://somerandomweb.space.ipfs.dweb.link/` (DNSLink)
- Direct CID: `https://dweb.link/ipfs/[CID]/`
- IPNS: `https://dweb.link/ipns/somerandomweb.space/`
- Alternative: `https://ipfs.io/ipfs/[CID]/`

### Manual Deployment

For local deployments, see: `../ipfs-deployment-tools/`

**Quick deploy:**
```bash
cd testIPFS
npm run build
cd ../ipfs-deployment-tools
node deploy-car.js
```

## Project Structure

```
testIPFS/
├── build/                               # Production build output
├── public/
│   └── index.html
├── scripts/
│   └── check-build-size.js              # Build size checker
├── src/
│   ├── App.tsx                          # Main component
│   ├── App.css                          # Styles
│   ├── index.tsx                        # Entry point
│   └── index.css                        # Global styles
├── package.json
├── tsconfig.json
└── README.md
```

## Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run check:size` - Check build size
- `npm run build:check` - Build and check size

## Learn More

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
