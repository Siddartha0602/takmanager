require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch((err) => console.error('MongoDB connection error:', err));


const employeeRoutes = require('./routes/employee');
const taskRoutes = require('./routes/task');

app.use('/api/employees', employeeRoutes);
app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => {
  res.send('API is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// Local instant AI suggestion endpoint for demo
app.post('/api/ai/suggest', (req, res) => {
  const { prompt } = req.body;
  let suggestion = {
    title: 'General Task',
    description: 'This is a general task. Please provide more details for a specific suggestion.'
  };
  let predictedTime = 2;
  if (prompt.toLowerCase().includes('login')) {
    suggestion = {
      title: 'Build Login Page',
      description: 'Create a secure and responsive login page for user authentication.'
    };
    predictedTime = 3;
  } else if (prompt.toLowerCase().includes('dashboard')) {
    suggestion = {
      title: 'Create Dashboard UI',
      description: 'Design and implement a dashboard interface to display key metrics.'
    };
    predictedTime = 4;
  } else if (prompt.toLowerCase().includes('api')) {
    suggestion = {
      title: 'Develop API Endpoint',
      description: 'Build and test a RESTful API endpoint for data access.'
    };
    predictedTime = 2;
  } else if (prompt.toLowerCase().includes('report')) {
    suggestion = {
      title: 'Generate Report',
      description: 'Create a report summarizing project progress and results.'
    };
    predictedTime = 2;
  } else if (prompt.toLowerCase().includes('test')) {
    suggestion = {
      title: 'Write Unit Tests',
      description: 'Write and run unit tests to ensure code quality.'
    };
    predictedTime = 1;
  }
  res.json({
    candidates: [
      { content: { parts: [ { text: suggestion.title }, { text: suggestion.description } ] } }
    ],
    predictedTime
  });
});
