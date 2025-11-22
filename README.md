# Email Chain Swimlane Visualizer

A webapp that transforms email chains into visual swim-lane timelines, making it easy to understand complex email conversations and handoffs.

## Features

- **AI-Powered Analysis**: Uses OpenAI GPT-4 to automatically identify participants and extract key milestones
- **Visual Swim Lanes**: Each participant gets their own lane with chronologically ordered milestone cards
- **Interactive Cards**: Click to expand cards and view the original email quotes
- **Edit Mode**: Modify summaries, delete milestones, or adjust the visualization
- **Flexible Input**: Handles various email formats (Gmail, Outlook, plain text)

## Project Structure

```
theia/
├── backend/              # Node.js/Express API
│   ├── routes/          # API endpoints
│   ├── services/        # OpenAI integration
│   └── server.js        # Main server file
├── frontend/            # React application
│   ├── src/
│   │   ├── components/  # React components
│   │   └── App.jsx      # Main app component
│   └── public/
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

### Running the Application

1. **Start the Backend Server** (from the backend directory)
   ```bash
   cd backend
   npm start
   ```
   The server will run on http://localhost:3001

2. **Start the Frontend** (from the frontend directory, in a new terminal)
   ```bash
   cd frontend
   npm start
   ```
   The app will open in your browser at http://localhost:3000

## Usage

1. **Paste Email Chain**: Copy and paste your email thread into the text area
2. **Analyze**: Click "Analyze Email Chain" to process with AI
3. **View Timeline**: See the swim-lane visualization with participants and milestones
4. **Interact**: Click on any card to expand and view the original email quote
5. **Edit (Optional)**: Toggle "Edit Mode" to modify summaries or delete milestones

## Example Email Format

```
From: student@university.edu
To: ta@university.edu
Date: Jan 15, 2024
Subject: Question about Homework 3

Hi TA,
I'm confused about question 3 on the homework...

---

From: ta@university.edu
To: student@university.edu
Date: Jan 15, 2024
Subject: Re: Question about Homework 3

Hi Student,
Let me clarify that for you...
```

## Technology Stack

- **Frontend**: React, Axios
- **Backend**: Node.js, Express
- **AI**: OpenAI GPT-4 API
- **Styling**: Custom CSS

## API Endpoints

- `POST /api/analyze` - Analyzes email chain and returns structured data
- `GET /health` - Health check endpoint

## Environment Variables

The backend uses the following environment variables (configured in `backend/.env`):

- `OPENAI_API_KEY` - Your OpenAI API key
- `PORT` - Server port (default: 3001)

## Development

- Backend runs on port 3001
- Frontend runs on port 3000 with proxy to backend
- Hot reload enabled for both frontend and backend (with nodemon)

## License

MIT
