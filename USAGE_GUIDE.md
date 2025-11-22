# Email Chain Swimlane Visualizer - Usage Guide

## Quick Start

### 1. Start the Application

**Terminal 1 - Backend Server:**
```bash
cd backend
npm start
```
Server runs on: http://localhost:3001

**Terminal 2 - Frontend Application:**
```bash
cd frontend
npm start
```
App opens at: http://localhost:3000

### 2. Using the Application

1. **Input Email Chain**
   - Paste your email thread into the text area
   - The app accepts various formats (Gmail, Outlook, plain text)
   - See `sample-email.txt` for an example

2. **Analyze**
   - Click "Analyze Email Chain"
   - AI will process the text (takes 5-15 seconds)
   - Identifies participants and extracts milestones

3. **View Results**
   - Each participant gets a color-coded swim lane
   - Milestones appear as cards in chronological order
   - Click any card to expand and see the original email quote

4. **Edit Mode (Optional)**
   - Click "✎ Edit Mode" to enable editing
   - Edit milestone summaries
   - Delete unwanted milestones
   - Click "✓ Done Editing" when finished

5. **New Analysis**
   - Click "← New Analysis" to start over

## Features

### AI-Powered Analysis
- Automatically identifies all participants (senders/receivers)
- Extracts key milestones from the conversation
- Generates concise summaries for each milestone
- Preserves original email quotes as proof

### Visual Swim Lanes
- Color-coded lanes for each participant
- Chronological timeline of events
- Clean, professional design
- Responsive layout

### Interactive Cards
- Collapsed view shows summary
- Expanded view shows original email text
- Smooth animations
- Easy to navigate

### Edit Capabilities
- Modify milestone summaries
- Delete milestones
- Changes persist in current session
- Non-destructive (original analysis preserved)

## Example Email Formats

### Gmail Format
```
From: user@gmail.com
To: recipient@gmail.com
Date: Jan 15, 2024
Subject: Meeting Request

Email body here...
```

### Outlook Format
```
From: User Name <user@company.com>
Sent: Monday, January 15, 2024 10:30 AM
To: Recipient Name <recipient@company.com>
Subject: Project Update

Email body here...
```

### Plain Text Format
```
user@email.com wrote on 1/15/24:
Email body here...

recipient@email.com replied:
Response here...
```

## Tips for Best Results

1. **Include Complete Headers**
   - From/To fields help identify participants
   - Dates help with chronological ordering
   - Subjects provide context

2. **Separate Messages Clearly**
   - Use "---" or similar separators between emails
   - Include reply indicators (Re:, Fwd:)

3. **Provide Context**
   - Include the full conversation thread
   - Don't truncate important details
   - Keep original formatting when possible

4. **Review and Edit**
   - AI analysis is good but not perfect
   - Use Edit Mode to refine results
   - Delete irrelevant milestones

## Troubleshooting

### Backend Issues
- **Port 3001 in use**: Change PORT in `backend/.env`
- **OpenAI API errors**: Check API key in `backend/.env`
- **Connection refused**: Ensure backend is running

### Frontend Issues
- **Port 3000 in use**: React will offer alternative port
- **Proxy errors**: Ensure backend is running first
- **Blank page**: Check browser console for errors

### Analysis Issues
- **No participants found**: Ensure email has From/To headers
- **Missing milestones**: Try more detailed email content
- **Wrong participant**: Edit the milestone in Edit Mode

## API Details

### POST /api/analyze
Analyzes email chain and returns structured data.

**Request:**
```json
{
  "emailText": "Full email chain text..."
}
```

**Response:**
```json
{
  "swimLanes": ["Participant 1", "Participant 2"],
  "milestones": [
    {
      "id": "milestone-1",
      "actor": "Participant 1",
      "summary": "Brief description",
      "proofText": "Original email quote",
      "timestamp": "2024-01-15T10:30:00",
      "position": 0
    }
  ]
}
```

## Sample Data

A sample email chain is provided in `sample-email.txt` for testing. This demonstrates:
- Student/TA conversation
- Multiple back-and-forth exchanges
- Clear milestones (questions, clarifications, answers)
- Proper email formatting

## Architecture

### Backend (Node.js/Express)
- `server.js` - Main server setup
- `routes/analyze.js` - API endpoint
- `services/openai.js` - AI integration

### Frontend (React)
- `App.jsx` - Main application logic
- `InputPanel.jsx` - Email input interface
- `Timeline.jsx` - Visualization container
- `SwimLane.jsx` - Individual participant lane
- `MilestoneCard.jsx` - Interactive milestone cards

## Performance

- **Analysis Time**: 5-15 seconds (depends on email length)
- **Token Usage**: ~500-2000 tokens per analysis
- **Concurrent Users**: Limited by OpenAI API rate limits
- **Browser Support**: Modern browsers (Chrome, Firefox, Safari, Edge)

## Security Notes

- API key stored in backend `.env` file
- Never expose API key in frontend code
- CORS enabled for localhost development
- Consider authentication for production use

## Future Enhancements

Potential improvements:
- Export to PDF/PNG
- Save/load analyses
- User authentication
- Collaborative editing
- Timeline view with date markers
- Search/filter milestones
- Custom participant colors
- Drag-and-drop card reordering
