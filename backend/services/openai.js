import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function getActionItemsForUser(emailText, userName, allParticipants) {
  try {
    const actionItemsResponse = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: `You are an expert at identifying action items from email chains for handoff purposes.

Identify all pending action items specifically for the user "${userName}".
Consider what this person needs to do next based on the conversation.

Return ONLY valid JSON in this exact format:
{
  "actionItems": [
    {
      "type": "todo|pending|completed",
      "priority": "high|medium|low",
      "text": "Brief action item description",
      "context": "Why this is needed (optional)"
    }
  ]
}`
        },
        {
          role: 'user',
          content: `Identify action items for "${userName}" from this email chain:\n\n${emailText}\n\nAll participants: ${allParticipants.join(', ')}`
        }
      ],
      temperature: 0.4,
    });

    const actionItemsText = actionItemsResponse.choices[0].message.content.trim();
    const actionItemsData = JSON.parse(actionItemsText);

    return actionItemsData.actionItems || [];
  } catch (error) {
    console.error('Error getting action items for user:', error);
    throw new Error(`Failed to get action items: ${error.message}`);
  }
}

export async function analyzeEmailChain(emailText) {
  try {
    // Step 1: Identify ALL participants from email signatures
    const participantsResponse = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: `You are an expert at analyzing email chains. Extract ALL unique participants by looking at their EMAIL SIGNATURES (the name they sign with at the end of each email, after "Thanks,", "Best,", "Regards,", etc.). 

IMPORTANT: 
- Extract EVERY unique participant, no matter how many there are (2, 3, 5, 10, or more)
- Do NOT limit to just 2 participants
- Do NOT use email addresses, use signature names
- If no signature is found, use a descriptive role
- Return ONLY a JSON array of ALL signature names found

Return format: ["Name1", "Name2", "Name3", ...] - include as many as you find`
        },
        {
          role: 'user',
          content: `Analyze this email chain and identify ALL unique participants from their signatures. Extract every single participant, not just the first few:\n\n${emailText}`
        }
      ],
      temperature: 0.3,
    });

    const participantsText = participantsResponse.choices[0].message.content.trim();
    const participants = JSON.parse(participantsText);

    // Step 2: Generate conversation title
    const titleResponse = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'Generate a short, descriptive title (4-8 words) that captures the main topic of this email conversation. Return ONLY the title text, nothing else.'
        },
        {
          role: 'user',
          content: `Generate a title for this email conversation:\n\n${emailText}`
        }
      ],
      temperature: 0.4,
    });

    const title = titleResponse.choices[0].message.content.trim().replace(/^["']|["']$/g, '');

    // Step 3: Generate TL;DR summary (2-3 sentences)
    const tldrResponse = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'Generate a concise TL;DR summary of this email conversation in 2-3 sentences. Focus on the main points and outcomes. Return ONLY the summary text, nothing else.'
        },
        {
          role: 'user',
          content: `Generate a 2-3 sentence TL;DR for this email conversation:\n\n${emailText}`
        }
      ],
      temperature: 0.4,
    });

    const tldr = tldrResponse.choices[0].message.content.trim();

    // Step 4: Extract milestones with ultra-concise summaries and recipients
    const milestonesResponse = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: `You are an expert at analyzing email chains for quick handoff. Create ULTRA-CONCISE milestone summaries.

For each milestone:
1. Identify the primary actor (sender) - MUST use EXACT name from the participants list provided
2. Identify ALL recipients of this message - MUST use EXACT names from the participants list
3. Create a 3-7 word summary using action verbs (e.g., "Asked about Q3 requirements", "Clarified BST implementation")
4. Assign an icon type: "question", "answer", "decision", "action", or "info"
5. Extract the exact quote from the email that supports this milestone

CRITICAL: 
- The "actor" field MUST exactly match one of the participant names provided
- The "recipients" array MUST contain exact participant names from the list
- Do not use variations or abbreviations

Return ONLY valid JSON in this exact format:
{
  "milestones": [
    {
      "actor": "Exact Participant Name from list",
      "recipients": ["Recipient1", "Recipient2"],
      "summary": "3-7 word action summary",
      "icon": "question|answer|decision|action|info",
      "proofText": "Exact quote from the email",
      "timestamp": "ISO date string or relative position"
    }
  ]
}`
        },
        {
          role: 'user',
          content: `Analyze this email chain and extract key milestones with ultra-concise summaries.\n\nIMPORTANT: Use ONLY these exact participant names for the "actor" and "recipients" fields: ${participants.join(', ')}\n\nEmail chain:\n${emailText}`
        }
      ],
      temperature: 0.4,
    });

    const milestonesText = milestonesResponse.choices[0].message.content.trim();
    const milestonesData = JSON.parse(milestonesText);

    // Step 4: Identify current user and extract action items
    const actionItemsResponse = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: `You are an expert at identifying action items from email chains for handoff purposes.

Identify:
1. The current user (the last recipient who needs to take action)
2. All pending action items for this user
3. Priority level for each item

Return ONLY valid JSON in this exact format:
{
  "currentUser": "Name of person receiving handoff",
  "actionItems": [
    {
      "type": "todo|pending|completed",
      "priority": "high|medium|low",
      "text": "Brief action item description",
      "context": "Why this is needed (optional)"
    }
  ]
}`
        },
        {
          role: 'user',
          content: `Identify the current user and their action items from this email chain:\n\n${emailText}\n\nParticipants: ${participants.join(', ')}`
        }
      ],
      temperature: 0.4,
    });

    const actionItemsText = actionItemsResponse.choices[0].message.content.trim();
    const actionItemsData = JSON.parse(actionItemsText);

    // Add IDs and positions to milestones
    const milestones = milestonesData.milestones.map((milestone, index) => ({
      id: `milestone-${index + 1}`,
      ...milestone,
      position: index,
    }));

    return {
      title: title,
      tldr: tldr,
      currentUser: actionItemsData.currentUser,
      actionItems: actionItemsData.actionItems || [],
      swimLanes: participants,
      milestones: milestones,
    };
  } catch (error) {
    console.error('Error analyzing email chain:', error);
    throw new Error(`Failed to analyze email chain: ${error.message}`);
  }
}
