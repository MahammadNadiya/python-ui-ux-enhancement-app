import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory store for simulation
const bookings: any[] = [];

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running!' });
});

// Booking Endpoint
app.post('/api/book', (req, res) => {
  try {
    const { name, email, phone, college, department, workshopId, title } = req.body;

    // Basic validation
    if (!name || !email || !phone) {
       res.status(400).json({ success: false, message: 'Name, Email, and Phone are required.' });
       return;
    }

    const newBooking = {
      id: Date.now().toString(),
      workshopId,
      title,
      name,
      email,
      phone,
      college,
      department,
      createdAt: new Date().toISOString()
    };

    bookings.push(newBooking);
    console.log(`[Backend] New Booking Received: ${name} for ${title}`);

    // Simulate network delay to mimic real processing time
    setTimeout(() => {
      res.status(201).json({
        success: true,
        message: 'Booking successfully confirmed!',
        booking: newBooking
      });
    }, 1500);
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 API Server running on http://localhost:${PORT}`);
});
