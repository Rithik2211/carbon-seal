const express = require('express');
const { v4: uuidv4 } = require('uuid');
const supabase = require('../utils/supabase');

const router = express.Router();

// Save a new template
router.post('/save', async (req, res) => {
  try {
    const {
      name,
      description,
      category,
      config,
      isPublic = false,
      creatorAddress
    } = req.body;

    if (!name || !config || !creatorAddress) {
      return res.status(400).json({ 
        error: 'Missing required template fields' 
      });
    }

    const templateId = uuidv4();

    const { data: template, error } = await supabase
      .from('project_templates')
      .insert({
        id: templateId,
        name,
        description,
        category,
        config,
        is_public: isPublic,
        creator_address: creatorAddress,
        usage_count: 0,
        created_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to save template' });
    }

    res.json({
      success: true,
      templateId,
      template
    });

  } catch (error) {
    console.error('Save template error:', error);
    res.status(500).json({ 
      error: 'Failed to save template',
      message: error.message 
    });
  }
});

// Get template by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data: template, error } = await supabase
      .from('project_templates')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !template) {
      return res.status(404).json({ error: 'Template not found' });
    }

    // Increment usage count
    await supabase
      .from('project_templates')
      .update({ usage_count: template.usage_count + 1 })
      .eq('id', id);

    res.json({
      success: true,
      template
    });

  } catch (error) {
    console.error('Get template error:', error);
    res.status(500).json({ 
      error: 'Failed to get template',
      message: error.message 
    });
  }
});

// Get all public templates
router.get('/public/list', async (req, res) => {
  try {
    const { category, limit = 20, offset = 0 } = req.query;

    let query = supabase
      .from('project_templates')
      .select('*')
      .eq('is_public', true)
      .order('usage_count', { ascending: false })
      .range(offset, offset + limit - 1);

    if (category) {
      query = query.eq('category', category);
    }

    const { data: templates, error } = await query;

    if (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to fetch templates' });
    }

    res.json({
      success: true,
      templates: templates || [],
      total: templates?.length || 0
    });

  } catch (error) {
    console.error('Get public templates error:', error);
    res.status(500).json({ 
      error: 'Failed to get templates',
      message: error.message 
    });
  }
});

// Get user's templates
router.get('/user/:address', async (req, res) => {
  try {
    const { address } = req.params;
    const { limit = 20, offset = 0 } = req.query;

    const { data: templates, error } = await supabase
      .from('project_templates')
      .select('*')
      .eq('creator_address', address)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to fetch user templates' });
    }

    res.json({
      success: true,
      templates: templates || [],
      total: templates?.length || 0
    });

  } catch (error) {
    console.error('Get user templates error:', error);
    res.status(500).json({ 
      error: 'Failed to get user templates',
      message: error.message 
    });
  }
});

// Update template
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const { data: template, error } = await supabase
      .from('project_templates')
      .update({
        ...updateData,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error || !template) {
      return res.status(404).json({ error: 'Template not found or update failed' });
    }

    res.json({
      success: true,
      template
    });

  } catch (error) {
    console.error('Update template error:', error);
    res.status(500).json({ 
      error: 'Failed to update template',
      message: error.message 
    });
  }
});

// Delete template
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from('project_templates')
      .delete()
      .eq('id', id);

    if (error) {
      return res.status(500).json({ error: 'Failed to delete template' });
    }

    res.json({
      success: true,
      message: 'Template deleted successfully'
    });

  } catch (error) {
    console.error('Delete template error:', error);
    res.status(500).json({ 
      error: 'Failed to delete template',
      message: error.message 
    });
  }
});

// Get template categories
router.get('/categories/list', async (req, res) => {
  try {
    const { data: categories, error } = await supabase
      .from('project_templates')
      .select('category')
      .eq('is_public', true);

    if (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to fetch categories' });
    }

    const uniqueCategories = [...new Set(categories?.map(c => c.category).filter(Boolean))];

    res.json({
      success: true,
      categories: uniqueCategories
    });

  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ 
      error: 'Failed to get categories',
      message: error.message 
    });
  }
});

// Search templates
router.get('/search', async (req, res) => {
  try {
    const { q, category, limit = 20, offset = 0 } = req.query;

    if (!q) {
      return res.status(400).json({ error: 'Search query required' });
    }

    let query = supabase
      .from('project_templates')
      .select('*')
      .or(`name.ilike.%${q}%,description.ilike.%${q}%`)
      .eq('is_public', true)
      .order('usage_count', { ascending: false })
      .range(offset, offset + limit - 1);

    if (category) {
      query = query.eq('category', category);
    }

    const { data: templates, error } = await query;

    if (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to search templates' });
    }

    res.json({
      success: true,
      templates: templates || [],
      total: templates?.length || 0,
      query: q
    });

  } catch (error) {
    console.error('Search templates error:', error);
    res.status(500).json({ 
      error: 'Failed to search templates',
      message: error.message 
    });
  }
});

module.exports = router;
