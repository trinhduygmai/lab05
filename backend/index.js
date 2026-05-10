require('dotenv').config();
const app = require("./app.js");
const { connectDB } = require('./config/db.js');

const port = process.env.PORT || 3000;

async function startServer() {
  try {
    await connectDB();

    app.listen(port, () => {
      console.log(`Server Listening on Port http://localhost:${port}`);
    });
  } catch (err) {
    console.error('Failed to connect MongoDB:', err.message || err);
    process.exit(1);
  }
}

startServer();

