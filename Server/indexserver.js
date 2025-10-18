import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const WEBHOOK_URL = "https://webhook.site/4999084c-aa49-46d5-bcca-1807255a5443";

app.post("/send-segment", async (req, res) => {
  try {
    await axios.post(WEBHOOK_URL, req.body);
    res.json({ success: true, dataSent: req.body });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(4000, () => console.log("Server running on port 4000"));
