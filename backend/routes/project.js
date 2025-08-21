const express = require('express');
const { v4: uuidv4 } = require('uuid');
const supabase = require('../utils/supabase');
const { 
  createCarbonTokenContract, 
  deploySubnet, 
  getAvalancheInfo 
} = require('../utils/avalanche');

const router = express.Router();

// Deploy a new carbon credit project
router.post('/deploy', async (req, res) => {
  try {
    const {
      projectConfig,
      deployerAddress,
      deployerPrivateKey
    } = req.body;

    if (!projectConfig || !deployerAddress) {
      return res.status(400).json({ 
        error: 'Missing required project configuration or deployer address' 
      });
    }

    // Generate unique project ID
    const projectId = uuidv4();
    
    // Create project record in database
    const { data: project, error: dbError } = await supabase
      .from('carbon_projects')
      .insert({
        id: projectId,
        name: projectConfig.name,
        description: projectConfig.description,
        location: projectConfig.location,
        sector: projectConfig.sector,
        total_supply: projectConfig.totalSupply,
        issuance_rate: projectConfig.issuanceRate,
        expiry_date: projectConfig.expiryDate,
        validators: projectConfig.validators || [],
        governance_config: projectConfig.governance,
        compliance_proofs: projectConfig.complianceProofs || [],
        deployer_address: deployerAddress,
        status: 'deploying',
        created_at: new Date().toISOString()
      })
      .select()
      .single();

    if (dbError) {
      console.error('Database error:', dbError);
      return res.status(500).json({ error: 'Failed to create project record' });
    }

    // Deploy subnet (if configured)
    let subnetInfo = null;
    if (projectConfig.deploySubnet) {
      subnetInfo = await deploySubnet({
        name: `${projectConfig.name}-Subnet`,
        chainId: projectConfig.chainId || 'C',
        validators: projectConfig.validators
      });
    }

    // Deploy carbon token contract
    const tokenContract = await createCarbonTokenContract(
      deployerAddress,
      {
        ...projectConfig,
        projectId
      }
    );

    // Update project with deployment info
    const { error: updateError } = await supabase
      .from('carbon_projects')
      .update({
        contract_address: tokenContract.contractAddress,
        subnet_id: subnetInfo?.subnetId,
        status: 'active',
        deployed_at: new Date().toISOString()
      })
      .eq('id', projectId);

    if (updateError) {
      console.error('Update error:', updateError);
    }

    // Return deployment result
    res.json({
      success: true,
      projectId,
      project: {
        ...project,
        contractAddress: tokenContract.contractAddress,
        subnetId: subnetInfo?.subnetId,
        status: 'active'
      },
      deployment: {
        tokenContract,
        subnet: subnetInfo,
        timestamp: Date.now()
      }
    });

  } catch (error) {
    console.error('Project deployment error:', error);
    res.status(500).json({ 
      error: 'Failed to deploy project',
      message: error.message 
    });
  }
});

// Get project details
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data: project, error } = await supabase
      .from('carbon_projects')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.json({
      success: true,
      project
    });

  } catch (error) {
    console.error('Get project error:', error);
    res.status(500).json({ 
      error: 'Failed to get project',
      message: error.message 
    });
  }
});

// Get all projects for a deployer
router.get('/deployer/:address', async (req, res) => {
  try {
    const { address } = req.params;

    const { data: projects, error } = await supabase
      .from('carbon_projects')
      .select('*')
      .eq('deployer_address', address)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to fetch projects' });
    }

    res.json({
      success: true,
      projects: projects || []
    });

  } catch (error) {
    console.error('Get deployer projects error:', error);
    res.status(500).json({ 
      error: 'Failed to get projects',
      message: error.message 
    });
  }
});

// Update project configuration
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const { data: project, error } = await supabase
      .from('carbon_projects')
      .update({
        ...updateData,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error || !project) {
      return res.status(404).json({ error: 'Project not found or update failed' });
    }

    res.json({
      success: true,
      project
    });

  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({ 
      error: 'Failed to update project',
      message: error.message 
    });
  }
});

// Delete project (soft delete)
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from('carbon_projects')
      .update({
        status: 'deleted',
        deleted_at: new Date().toISOString()
      })
      .eq('id', id);

    if (error) {
      return res.status(500).json({ error: 'Failed to delete project' });
    }

    res.json({
      success: true,
      message: 'Project deleted successfully'
    });

  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({ 
      error: 'Failed to delete project',
      message: error.message 
    });
  }
});

module.exports = router;
