const express = require("express");
const axios = require("axios");

const router = express.Router();
const url = "http://fs1.co.il/bus/phones/list.php";

// route ראשי - מחזיר את כל הרשימה
router.get("/", async (req, res) => {
  try {
    const response = await axios.get(url);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "שגיאה בקבלת הנתונים" });
  }
});

// route לפי id - מחזיר טלפון בודד
router.get("/single/:id", async (req, res) => {
  try {
    const response = await axios.get(url);
    const phone = response.data.find(p => p.id === req.params.id);
    if (phone) {
      res.json(phone);
    } else {
      res.status(404).json({ error: "טלפון לא נמצא" });
    }
  } catch (err) {
    res.status(500).json({ error: "שגיאה בקבלת הנתונים" });
  }
});

// route לפי חיפוש בשם, מעבד או כרטיס גרפי
router.get("/search", async (req, res) => {
  try {
    const response = await axios.get(url);
    const query = req.query.s?.toLowerCase() || "";
    const filtered = response.data.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.cpu.toLowerCase().includes(query) ||
      p.gpu.toLowerCase().includes(query)
    );
    res.json(filtered);
  } catch (err) {
    res.status(500).json({ error: "שגיאה בקבלת הנתונים" });
  }
});

module.exports = router;
