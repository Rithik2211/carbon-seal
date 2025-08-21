const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'CarbonSeal Backend API (Mock)'
  });
});

// Mock project deployment
app.post('/api/project/deploy', (req, res) => {
  const { projectConfig, deployerAddress } = req.body;
  
  // Simulate deployment delay
  setTimeout(() => {
    res.json({
      success: true,
      projectId: 'mock-project-' + Date.now(),
      project: {
        name: projectConfig.name,
        status: 'active',
        contractAddress: '0x' + Math.random().toString(36).substr(2, 40),
        subnetId: 'Subnet-' + Math.random().toString(36).substr(2, 9)
      },
      deployment: {
        tokenContract: {
          contractAddress: '0x' + Math.random().toString(36).substr(2, 40),
          deployerAddress,
          projectId: 'mock-project-' + Date.now(),
          name: projectConfig.name,
          symbol: 'CARBON',
          totalSupply: projectConfig.totalSupply || 1000000,
          decimals: 18
        },
        subnet: {
          subnetId: 'Subnet-' + Math.random().toString(36).substr(2, 9),
          name: `${projectConfig.name}-Subnet`,
          chainId: 'C',
          status: 'active',
          validators: projectConfig.validators || [],
          deploymentTime: Date.now()
        },
        timestamp: Date.now()
      }
    });
  }, 2000);
});

// Mock project details
app.get('/api/project/:id', (req, res) => {
  res.json({
    success: true,
    project: {
      id: req.params.id,
      name: 'Mock Carbon Project',
      description: 'A mock carbon credit project for demonstration',
      location: 'Global',
      sector: 'forest',
      totalSupply: 1000000,
      issuanceRate: 1000,
      expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
      validators: ['0x1234567890123456789012345678901234567890'],
      governance: {},
      complianceProofs: [],
      deployerAddress: '0x1234567890123456789012345678901234567890',
      status: 'active',
      contractAddress: '0x' + Math.random().toString(36).substr(2, 40),
      subnetId: 'Subnet-' + Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      deployedAt: new Date().toISOString()
    }
  });
});

// Mock monitoring data
app.get('/api/monitor/:id', (req, res) => {
  res.json({
    success: true,
    projectId: req.params.id,
    project: {
      name: 'Mock Carbon Project',
      status: 'active',
      contractAddress: '0x' + Math.random().toString(36).substr(2, 40),
      subnetId: 'Subnet-' + Math.random().toString(36).substr(2, 9)
    },
    metrics: {
      totalSupply: 1000000,
      totalMinted: Math.floor(Math.random() * 500000) + 100000,
      totalTransferred: Math.floor(Math.random() * 200000) + 50000,
      circulatingSupply: Math.floor(Math.random() * 300000) + 50000,
      tps: Math.floor(Math.random() * 10) + 1,
      activeValidators: Math.floor(Math.random() * 5) + 3,
      totalValidators: 5
    },
    network: {
      health: { healthy: true },
      avaxInfo: {
        version: 'v1.10.0',
        databaseVersion: 'v1.4.0',
        rpcVersion: '22.0',
        gitCommit: 'mock-commit'
      }
    },
    tokenBalance: {
      address: '0x1234567890123456789012345678901234567890',
      balance: Math.floor(Math.random() * 1000000),
      symbol: 'CARBON'
    },
    recentTransactions: [
      {
        hash: '0x' + Math.random().toString(36).substr(2, 15),
        type: 'mint',
        amount: Math.floor(Math.random() * 10000),
        from: '0x1234567890123456789012345678901234567890',
        to: '0x' + Math.random().toString(36).substr(2, 40),
        timestamp: Date.now() - Math.random() * 86400000,
        status: 'confirmed'
      },
      {
        hash: '0x' + Math.random().toString(36).substr(2, 15),
        type: 'transfer',
        amount: Math.floor(Math.random() * 5000),
        from: '0x' + Math.random().toString(36).substr(2, 40),
        to: '0x' + Math.random().toString(36).substr(2, 40),
        timestamp: Date.now() - Math.random() * 172800000,
        status: 'confirmed'
      }
    ],
    validators: [
      {
        address: '0x1234567890123456789012345678901234567890',
        status: 'online',
        uptime: Math.floor(Math.random() * 100),
        lastSeen: Date.now() - Math.random() * 3600000
      }
    ],
    healthStatus: {
      overall: 'healthy',
      network: 'healthy',
      validators: 'healthy',
      contract: 'healthy',
      compliance: 'healthy'
    },
    lastUpdated: Date.now()
  });
});

// Mock logs
app.get('/api/monitor/:id/logs', (req, res) => {
  const logs = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    timestamp: Date.now() - i * 60000,
    level: ['info', 'warning', 'error'][Math.floor(Math.random() * 3)],
    message: [
      'Carbon credits minted successfully',
      'Validator node connected',
      'Compliance check passed',
      'Transaction confirmed',
      'Network health check completed',
      'ESG certification uploaded',
      'Governance proposal submitted'
    ][Math.floor(Math.random() * 7)],
    details: {
      transactionHash: Math.random() > 0.5 ? '0x' + Math.random().toString(36).substr(2, 15) : null,
      amount: Math.random() > 0.5 ? Math.floor(Math.random() * 10000) : null,
      validator: Math.random() > 0.7 ? '0x' + Math.random().toString(36).substr(2, 40) : null
    }
  }));

  res.json({
    success: true,
    projectId: req.params.id,
    logs,
    total: logs.length
  });
});

// Mock template save
app.post('/api/template/save', (req, res) => {
  const { name, description, category, config, isPublic, creatorAddress } = req.body;
  
  res.json({
    success: true,
    templateId: 'mock-template-' + Date.now(),
    template: {
      id: 'mock-template-' + Date.now(),
      name,
      description,
      category,
      config,
      isPublic,
      creatorAddress,
      usageCount: 0,
      createdAt: new Date().toISOString()
    }
  });
});

// Mock public templates
app.get('/api/template/public/list', (req, res) => {
  const templates = [
    {
      id: 'template-1',
      name: 'Forest Conservation Template',
      description: 'Standard template for forest conservation carbon credit projects',
      category: 'forest-conservation',
      isPublic: true,
      creatorAddress: '0x0000000000000000000000000000000000000000',
      usageCount: 15,
      createdAt: new Date().toISOString()
    },
    {
      id: 'template-2',
      name: 'Renewable Energy Template',
      description: 'Template for renewable energy carbon credit projects',
      category: 'renewable-energy',
      isPublic: true,
      creatorAddress: '0x0000000000000000000000000000000000000000',
      usageCount: 8,
      createdAt: new Date().toISOString()
    },
    {
      id: 'template-3',
      name: 'Ocean Conservation Template',
      description: 'Template for ocean conservation and blue carbon projects',
      category: 'ocean-conservation',
      isPublic: true,
      creatorAddress: '0x0000000000000000000000000000000000000000',
      usageCount: 12,
      createdAt: new Date().toISOString()
    }
  ];

  res.json({
    success: true,
    templates,
    total: templates.length
  });
});

// Mock template categories
app.get('/api/template/categories/list', (req, res) => {
  res.json({
    success: true,
    categories: ['forest-conservation', 'renewable-energy', 'ocean-conservation', 'agriculture', 'waste-management']
  });
});

// Mock template by ID
app.get('/api/template/:id', (req, res) => {
  res.json({
    success: true,
    template: {
      id: req.params.id,
      name: 'Mock Template',
      description: 'A mock template for demonstration',
      category: 'forest-conservation',
      config: { nodes: [], edges: [], projectConfig: {} },
      isPublic: true,
      creatorAddress: '0x0000000000000000000000000000000000000000',
      usageCount: 5,
      createdAt: new Date().toISOString()
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 CarbonSeal Mock Backend running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🔗 API Base: http://localhost:${PORT}/api`);
});

module.exports = app;
