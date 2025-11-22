import express from 'express';
import { analyzeEmailChain } from '../services/openai.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { emailText } = req.body;

    if (!emailText || emailText.trim().length === 0) {
      return res.status(400).json({ 
        error: 'Email text is required' 
      });
    }

    console.log('Analyzing email chain...');
    const result = await analyzeEmailChain(emailText);
    
    console.log('Analysis complete:', {
      swimLanes: result.swimLanes.length,
      milestones: result.milestones.length
    });

    res.json(result);
  } catch (error) {
    console.error('Error in analyze route:', error);
    res.status(500).json({ 
      error: 'Failed to analyze email chain',
      details: error.message 
    });
  }
});

export default router;
