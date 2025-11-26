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

## IPFS Deployment

IPFS deployment scripts have been moved to a separate folder: `../ipfs-deployment-tools/`

See the [ipfs-deployment-tools README](../ipfs-deployment-tools/README.md) for deployment options.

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
