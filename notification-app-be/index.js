const express = require('express');
const cors = require('cors');
const { Log } = require('logging-middleware');

const app = express();
const PORT = 5000;

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

const telemetryHistory = [];

app.get('/api/health', async (req, res) => {
  try {
    const logDetails = {
      stack: "Backend",
      level: "Info",
      package: "Middleware",
      message: "Frontend checked health status",
      timestamp: new Date().toLocaleTimeString()
    };

    const serviceResponse = await Log(logDetails.stack, logDetails.level, logDetails.package, logDetails.message);
    
    telemetryHistory.unshift({
      id: serviceResponse?.logID || `local-${Math.random().toString(36).substr(2, 9)}`,
      ...logDetails
    });
    
    res.status(200).json({ status: "healthy", logs: telemetryHistory });
  } catch (error) {
    console.error("Telemetry error:", error.message);
    res.status(500).json({ error: "Failed to process telemetry log" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Backend active on port ${PORT}`);
});
