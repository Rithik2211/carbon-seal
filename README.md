# CarbonSeal - Encrypted Carbon Credit & ESG Compliance Hub

A no-code web app to issue, tokenize, trade, and monitor carbon credits with encrypted ESG compliance proofs on Avalanche.

## 🎯 Problem → Solution

**Problem**: Carbon credits are fragmented, unverifiable, and often double-counted. ESG compliance is hard to audit transparently.

**Solution**: A no-code web app to issue, tokenize, trade, and monitor carbon credits with encrypted ESG compliance proofs — all on Avalanche.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Docker
- MetaMask wallet
- Avalanche Fuji testnet configured

### 1. Start AvalancheGo Node
```bash
docker run -it -p 9650:9650 avaplatform/avalanchego
```

### 2. Backend Setup
```bash
cd backend
npm install
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 4. Environment Variables
Create `.env` files in both `backend/` and `frontend/` directories:

**Backend (.env)**
```
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
AVALANCHE_RPC_URL=http://localhost:9650/ext/bc/C/rpc
AVALANCHE_CHAIN_ID=43113
```

**Frontend (.env.local)**
```
NEXT_PUBLIC_BACKEND_URL=http://localhost:3001
NEXT_PUBLIC_AVALANCHE_RPC_URL=http://localhost:9650/ext/bc/C/rpc
```

## 🏗️ Architecture

### Frontend
- **Next.js 14** - React framework
- **TailwindCSS** - Styling
- **Shadcn UI** - Component library
- **Redux Toolkit** - State management
- **React-Flow** - Drag-and-drop ESG process builder
- **GSAP** - Animations
- **MetaMask SDK** - Wallet integration

### Backend
- **Node.js + Express** - API server
- **AvalancheJS SDK** - Blockchain integration
- **Supabase** - Database
- **Child Process** - Avalanche CLI integration

### Blockchain
- **Avalanche Fuji Testnet** - Development network
- **Custom Subnets** - Carbon project isolation
- **ERC20-like Tokens** - Carbon credits

## 📁 Project Structure

```
carbon-seal/
├── frontend/                 # Next.js application
│   ├── src/
│   │   ├── app/             # App router pages
│   │   ├── components/      # Reusable components
│   │   ├── lib/            # Utilities and configurations
│   │   └── store/          # Redux store
├── backend/                 # Express.js API
│   ├── routes/             # API routes
│   ├── services/           # Business logic
│   └── utils/              # Utilities
├── contracts/              # Smart contracts (optional)
└── docker/                 # Docker configurations
```

## 🎨 Features

### 1. **Intro Page** (`/`)
- Dark, glassmorphic UI with GSAP animations
- Explains carbon credit problems and blockchain solutions
- MetaMask wallet connection

### 2. **Landing Page** (`/landing`)
- App description and features
- "Create Carbon Credit Project" button

### 3. **Project Builder** (`/builder`)
- Drag-and-drop ESG process builder using React-Flow
- Project configuration blocks:
  - Project Info (name, location, sector)
  - Tokenomics (supply, issuance rate, expiry)
  - Validators/Auditors
  - Governance
  - Compliance (ESG certifications)

### 4. **Monitoring Dashboard** (`/dashboard/:id`)
- Real-time project monitoring
- Credits minted/used tracking
- Validator list
- TPS monitoring
- Health status

### 5. **Template Library** (`/templates`)
- Save and load ESG project templates
- Public template sharing registry

## 🔧 API Endpoints

- `POST /project/deploy` - Deploy carbon project
- `GET /project/:id` - Get project details
- `GET /monitor/:id` - Get monitoring stats
- `POST /template/save` - Save template
- `GET /template/:id` - Load template

## 🎯 Hackathon Deliverables

✅ **Frontend**: Complete Next.js app with all pages  
✅ **Backend**: Express API with Avalanche integration  
✅ **Database**: Supabase integration  
✅ **Blockchain**: Avalanche subnet/token deployment  
✅ **Docker**: AvalancheGo local node  

## 🚀 Deployment

1. **Fuji Testnet**: All deployments go to Avalanche Fuji testnet
2. **Mainnet**: Disabled for hackathon (safety)
3. **Local Development**: Full local stack with Docker

## 📊 Demo Flow

1. Connect MetaMask wallet
2. Create carbon project using drag-and-drop builder
3. Deploy to Fuji testnet
4. Monitor real-time metrics
5. Save project as template

---

**Built for Hackathon** - Full working MVP ready for demo and pitch!
