
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/health", (req, res) => {
  res.status(200).json({
    assistant: "ARCAN",
    status: "online"
  });
});

app.post("/chat", async (req, res) => {
  const message = req.body.message;

  if (!message || typeof message !== "string") {
    return res.status(400).json({
      error: "Messaggio non valido."
    });
  }

  res.json({
    assistant: "ARCAN",
    reply: "Ho ricevuto il tuo messaggio: " + message
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("ARCAN avviato sulla porta " + PORT);
});

