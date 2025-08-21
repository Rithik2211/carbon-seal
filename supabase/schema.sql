-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Carbon Projects Table
CREATE TABLE carbon_projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    location VARCHAR(255),
    sector VARCHAR(100),
    total_supply BIGINT,
    issuance_rate INTEGER,
    expiry_date TIMESTAMP,
    validators TEXT[], -- Array of validator addresses
    governance_config JSONB, -- Governance configuration
    compliance_proofs JSONB[], -- Array of compliance proof objects
    deployer_address VARCHAR(42) NOT NULL, -- Ethereum address
    contract_address VARCHAR(42), -- Deployed contract address
    subnet_id VARCHAR(100), -- Avalanche subnet ID
    status VARCHAR(50) DEFAULT 'draft' CHECK (status IN ('draft', 'deploying', 'active', 'paused', 'deleted')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deployed_at TIMESTAMP WITH TIME ZONE,
    deleted_at TIMESTAMP WITH TIME ZONE
);

-- Project Templates Table
CREATE TABLE project_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    config JSONB NOT NULL, -- Template configuration
    is_public BOOLEAN DEFAULT false,
    creator_address VARCHAR(42) NOT NULL, -- Ethereum address
    usage_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Project Monitoring Logs Table
CREATE TABLE project_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES carbon_projects(id) ON DELETE CASCADE,
    level VARCHAR(20) CHECK (level IN ('info', 'warning', 'error')),
    message TEXT NOT NULL,
    details JSONB, -- Additional log details
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Project Transactions Table
CREATE TABLE project_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES carbon_projects(id) ON DELETE CASCADE,
    transaction_hash VARCHAR(66) NOT NULL,
    type VARCHAR(50) NOT NULL, -- 'mint', 'transfer', 'burn', etc.
    amount BIGINT NOT NULL,
    from_address VARCHAR(42),
    to_address VARCHAR(42),
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'failed')),
    block_number BIGINT,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Validator Status Table
CREATE TABLE validator_status (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES carbon_projects(id) ON DELETE CASCADE,
    validator_address VARCHAR(42) NOT NULL,
    status VARCHAR(20) DEFAULT 'offline' CHECK (status IN ('online', 'offline', 'syncing')),
    uptime_percentage DECIMAL(5,2),
    last_seen TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_carbon_projects_deployer ON carbon_projects(deployer_address);
CREATE INDEX idx_carbon_projects_status ON carbon_projects(status);
CREATE INDEX idx_carbon_projects_created_at ON carbon_projects(created_at);
CREATE INDEX idx_project_templates_creator ON project_templates(creator_address);
CREATE INDEX idx_project_templates_public ON project_templates(is_public);
CREATE INDEX idx_project_templates_category ON project_templates(category);
CREATE INDEX idx_project_logs_project_id ON project_logs(project_id);
CREATE INDEX idx_project_logs_timestamp ON project_logs(timestamp);
CREATE INDEX idx_project_transactions_project_id ON project_transactions(project_id);
CREATE INDEX idx_project_transactions_hash ON project_transactions(transaction_hash);
CREATE INDEX idx_validator_status_project_id ON validator_status(project_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at triggers
CREATE TRIGGER update_carbon_projects_updated_at 
    BEFORE UPDATE ON carbon_projects 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_project_templates_updated_at 
    BEFORE UPDATE ON project_templates 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_validator_status_updated_at 
    BEFORE UPDATE ON validator_status 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) policies
ALTER TABLE carbon_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE validator_status ENABLE ROW LEVEL SECURITY;

-- Carbon Projects policies
CREATE POLICY "Users can view their own projects" ON carbon_projects
    FOR SELECT USING (deployer_address = current_setting('request.jwt.claims', true)::json->>'address');

CREATE POLICY "Users can insert their own projects" ON carbon_projects
    FOR INSERT WITH CHECK (deployer_address = current_setting('request.jwt.claims', true)::json->>'address');

CREATE POLICY "Users can update their own projects" ON carbon_projects
    FOR UPDATE USING (deployer_address = current_setting('request.jwt.claims', true)::json->>'address');

-- Project Templates policies
CREATE POLICY "Users can view public templates" ON project_templates
    FOR SELECT USING (is_public = true);

CREATE POLICY "Users can view their own templates" ON project_templates
    FOR SELECT USING (creator_address = current_setting('request.jwt.claims', true)::json->>'address');

CREATE POLICY "Users can insert their own templates" ON project_templates
    FOR INSERT WITH CHECK (creator_address = current_setting('request.jwt.claims', true)::json->>'address');

CREATE POLICY "Users can update their own templates" ON project_templates
    FOR UPDATE USING (creator_address = current_setting('request.jwt.claims', true)::json->>'address');

-- Project Logs policies
CREATE POLICY "Users can view logs for their projects" ON project_logs
    FOR SELECT USING (
        project_id IN (
            SELECT id FROM carbon_projects 
            WHERE deployer_address = current_setting('request.jwt.claims', true)::json->>'address'
        )
    );

-- Project Transactions policies
CREATE POLICY "Users can view transactions for their projects" ON project_transactions
    FOR SELECT USING (
        project_id IN (
            SELECT id FROM carbon_projects 
            WHERE deployer_address = current_setting('request.jwt.claims', true)::json->>'address'
        )
    );

-- Validator Status policies
CREATE POLICY "Users can view validator status for their projects" ON validator_status
    FOR SELECT USING (
        project_id IN (
            SELECT id FROM carbon_projects 
            WHERE deployer_address = current_setting('request.jwt.claims', true)::json->>'address'
        )
    );

-- Insert some sample data for testing
INSERT INTO project_templates (name, description, category, config, is_public, creator_address) VALUES
(
    'Forest Conservation Template',
    'Standard template for forest conservation carbon credit projects',
    'forest-conservation',
    '{"nodes": [], "edges": [], "projectConfig": {"sector": "forest", "totalSupply": 1000000}}',
    true,
    '0x0000000000000000000000000000000000000000'
),
(
    'Renewable Energy Template',
    'Template for renewable energy carbon credit projects',
    'renewable-energy',
    '{"nodes": [], "edges": [], "projectConfig": {"sector": "renewable-energy", "totalSupply": 500000}}',
    true,
    '0x0000000000000000000000000000000000000000'
),
(
    'Ocean Conservation Template',
    'Template for ocean conservation and blue carbon projects',
    'ocean-conservation',
    '{"nodes": [], "edges": [], "projectConfig": {"sector": "ocean", "totalSupply": 750000}}',
    true,
    '0x0000000000000000000000000000000000000000'
);
