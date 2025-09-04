// index.js
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config(); // يقرأ ملف .env

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// POST /send
app.post("/send", async (req, res) => {
  const { name, email, phone, branch, specialty, date, message } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({ success: false, error: "Missing required fields" });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "Gmail", // ممكن تغييره حسب SMTP
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO, // ايميل صاحب العيادة
      subject: "New Reservation",
      text: `
Name: ${name}
Email: ${email}
Phone: ${phone}
Branch: ${branch}
Specialty: ${specialty}
Date: ${date}
Message: ${message}
      `,
    });

    res.json({ success: true });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ success: false, error: "Server error" });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
