const express = require('express');
const supabase = require('../utils/supabase');
const { 
  getAvalancheInfo, 
  getNetworkHealth, 
  getTokenBalance 
} = require('../utils/avalanche');

const router = express.Router();

// Get monitoring stats for a project
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Get project details
    const { data: project, error: projectError } = await supabase
      .from('carbon_projects')
      .select('*')
      .eq('id', id)
      .single();

    if (projectError || !project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Get Avalanche network health
    const networkHealth = await getNetworkHealth();
    
    // Get token balance (simulated for MVP)
    const tokenBalance = await getTokenBalance(
      project.contract_address,
      project.deployer_address
    );

    // Get recent transactions (simulated)
    const recentTransactions = [
      {
        hash: '0x' + Math.random().toString(36).substr(2, 15),
        type: 'mint',
        amount: Math.floor(Math.random() * 10000),
        from: project.deployer_address,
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
    ];

    // Calculate metrics
    const totalMinted = recentTransactions
      .filter(tx => tx.type === 'mint')
      .reduce((sum, tx) => sum + tx.amount, 0);

    const totalTransferred = recentTransactions
      .filter(tx => tx.type === 'transfer')
      .reduce((sum, tx) => sum + tx.amount, 0);

    const tps = recentTransactions.length / 24; // Transactions per hour / 24

    // Get validator status
    const validators = project.validators || [];
    const validatorStatus = validators.map(validator => ({
      address: validator,
      status: Math.random() > 0.1 ? 'online' : 'offline',
      uptime: Math.floor(Math.random() * 100),
      lastSeen: Date.now() - Math.random() * 3600000
    }));

    // Project health status
    const healthStatus = {
      overall: 'healthy',
      network: networkHealth.healthy ? 'healthy' : 'degraded',
      validators: validatorStatus.filter(v => v.status === 'online').length / validators.length > 0.5 ? 'healthy' : 'degraded',
      contract: 'healthy',
      compliance: project.compliance_proofs?.length > 0 ? 'healthy' : 'warning'
    };

    // Determine overall health
    const healthScores = Object.values(healthStatus).map(h => h === 'healthy' ? 1 : h === 'warning' ? 0.5 : 0);
    const overallHealth = healthScores.reduce((sum, score) => sum + score, 0) / healthScores.length;
    
    if (overallHealth < 0.5) {
      healthStatus.overall = 'critical';
    } else if (overallHealth < 0.8) {
      healthStatus.overall = 'degraded';
    }

    res.json({
      success: true,
      projectId: id,
      project: {
        name: project.name,
        status: project.status,
        contractAddress: project.contract_address,
        subnetId: project.subnet_id
      },
      metrics: {
        totalSupply: project.total_supply,
        totalMinted,
        totalTransferred,
        circulatingSupply: totalMinted - totalTransferred,
        tps: Math.round(tps * 100) / 100,
        activeValidators: validatorStatus.filter(v => v.status === 'online').length,
        totalValidators: validators.length
      },
      network: {
        health: networkHealth,
        avaxInfo: await getAvalancheInfo()
      },
      tokenBalance,
      recentTransactions: recentTransactions.slice(0, 10),
      validators: validatorStatus,
      healthStatus,
      lastUpdated: Date.now()
    });

  } catch (error) {
    console.error('Monitoring error:', error);
    res.status(500).json({ 
      error: 'Failed to get monitoring data',
      message: error.message 
    });
  }
});

// Get real-time logs for a project
router.get('/:id/logs', async (req, res) => {
  try {
    const { id } = req.params;
    const { limit = 50 } = req.query;

    // Simulate project logs
    const logs = Array.from({ length: Math.min(limit, 100) }, (_, i) => ({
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
      projectId: id,
      logs,
      total: logs.length
    });

  } catch (error) {
    console.error('Logs error:', error);
    res.status(500).json({ 
      error: 'Failed to get logs',
      message: error.message 
    });
  }
});

// Get network-wide statistics
router.get('/network/stats', async (req, res) => {
  try {
    const networkHealth = await getNetworkHealth();
    const avaxInfo = await getAvalancheInfo();

    // Get all active projects
    const { data: projects, error } = await supabase
      .from('carbon_projects')
      .select('id, name, status, total_supply, created_at')
      .eq('status', 'active');

    if (error) {
      console.error('Database error:', error);
    }

    const totalProjects = projects?.length || 0;
    const totalSupply = projects?.reduce((sum, p) => sum + (p.total_supply || 0), 0) || 0;

    res.json({
      success: true,
      network: {
        health: networkHealth,
        info: avaxInfo,
        totalNodes: Math.floor(Math.random() * 1000) + 100,
        activeValidators: Math.floor(Math.random() * 100) + 50
      },
      carbonProjects: {
        total: totalProjects,
        active: totalProjects,
        totalSupply,
        averageSupply: totalProjects > 0 ? totalSupply / totalProjects : 0
      },
      performance: {
        avgTPS: Math.floor(Math.random() * 5000) + 1000,
        blockTime: Math.floor(Math.random() * 3) + 2,
        finality: Math.floor(Math.random() * 5) + 1
      },
      lastUpdated: Date.now()
    });

  } catch (error) {
    console.error('Network stats error:', error);
    res.status(500).json({ 
      error: 'Failed to get network stats',
      message: error.message 
    });
  }
});

module.exports = router;
