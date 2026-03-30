import express from "express";
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/fao", async (req, res) => {
  try {
    const qs = new URLSearchParams(req.query).toString();
    const url = `https://fenixservices.fao.org/faostat/api/v1/en/data/CP?${qs}`;
    const r = await fetch(url);
    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(502).json({ error: String(e) });
  }
});

app.listen(PORT);
