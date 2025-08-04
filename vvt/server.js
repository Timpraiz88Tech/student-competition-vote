const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Sample contestants data
let contestants = [
  {
    id: 1,
    name: "Sarah Johnson",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
    votes: 0,
    description: "Passionate about community service and youth empowerment"
  },
  {
    id: 2,
    name: "Michael Chen",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    votes: 0,
    description: "Dedicated to academic excellence and leadership"
  },
  {
    id: 3,
    name: "Aisha Patel",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
    votes: 0,
    description: "Advocate for environmental sustainability"
  },
  {
    id: 4,
    name: "David Osei",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    votes: 0,
    description: "Champion of cultural diversity and inclusion"
  },
  {
    id: 5,
    name: "Fatima Hassan",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face",
    votes: 0,
    description: "Inspiring future leaders through mentorship"
  },
  {
    id: 6,
    name: "James Wilson",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face",
    votes: 0,
    description: "Innovator in technology and education"
  }
];

// Store voting transactions
let transactions = [];

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/api/contestants', (req, res) => {
  res.json(contestants);
});

app.post('/api/vote', (req, res) => {
  const { contestantId, voterName, voterPhone, amount, voteCount } = req.body;
  
  const contestant = contestants.find(c => c.id === parseInt(contestantId));
  if (!contestant) {
    return res.status(404).json({ error: 'Contestant not found' });
  }

  // Create transaction
  const transaction = {
    id: uuidv4(),
    contestantId: parseInt(contestantId),
    contestantName: contestant.name,
    voterName,
    voterPhone,
    amount: parseFloat(amount),
    voteCount: parseInt(voteCount),
    timestamp: new Date(),
    status: 'pending'
  };

  transactions.push(transaction);

  // Simulate payment processing
  setTimeout(() => {
    // Update contestant votes
    contestant.votes += parseInt(voteCount);
    transaction.status = 'completed';
    
    // Emit real-time update to all clients
    io.emit('voteUpdate', {
      contestants: contestants,
      transaction: transaction
    });
  }, 2000);

  res.json({
    success: true,
    transaction: transaction,
    message: 'Vote submitted successfully! Processing payment...'
  });
});

app.get('/api/transactions', (req, res) => {
  res.json(transactions);
});

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('New client connected');
  
  // Send initial data to new client
  socket.emit('initialData', { contestants });
  
  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

// Download endpoint for mobile app
app.get('/download', (req, res) => {
  res.json({
    downloadUrl: 'https://example.com/face-of-new-life-voting-app.apk',
    message: 'Download link for mobile application'
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT} to view the voting application`);
}); 