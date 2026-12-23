const express = require("express");
const app = express();
const dotenv = require("dotenv");
const cors = require("cors");
const body_parser = require("body-parser");
const db_connect = require("./utils/db");

dotenv.config();
app.use(body_parser.json());

if (process.env.NODE_ENV === "production") {
  /* CORS(cross origin resource sharing) allows your backend to tell the browser which frontend addresses can read its API responses.
  My frontend and backend run on different ports.
  Application	Address
  React frontend admin dashboard	http://localhost:5173 
  Next.js frontend public news website http://localhost:3000
  Express backend(api responses)	http://localhost:5001
*/
  app.use(cors());
} else {
  app.use(
    cors({
      origin: ["http://localhost:5173", "http://localhost:3000"],
    }),
  );
}

const port = process.env.PORT || process.env.port || 5001;
app.use("/", require("./routes/authRoutes"));
app.use("/", require("./routes/newsRoutes"));
app.get("/", (req, res) => res.send("Hello Hasan"));

db_connect();
app.listen(port, "0.0.0.0", () =>
  console.log(`Server is running on port ${port}`),
);
