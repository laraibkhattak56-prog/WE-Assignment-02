
import app from "./app.js";
import { initDb } from "./db.js";

const PORT = process.env.PORT || 5000;

// Connect database and start server
initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error);
  });
