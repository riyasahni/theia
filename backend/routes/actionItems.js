import express from 'express';
import { getActionItemsForUser } from '../services/openai.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { emailText, userName, allParticipants } = req.body;

    if (!emailText || !userName || !allParticipants) {
      return res.status(400).json({ 
        error: 'emailText, userName, and allParticipants are required' 
      });
    }

    console.log(`Getting action items for user: ${userName}`);
    const actionItems = await getActionItemsForUser(emailText, userName, allParticipants);
    
    console.log(`Found ${actionItems.length} action items for ${userName}`);

    res.json({ actionItems });
  } catch (error) {
    console.error('Error in action items route:', error);
    res.status(500).json({ 
      error: 'Failed to get action items',
      details: error.message 
    });
  }
});

export default router;
