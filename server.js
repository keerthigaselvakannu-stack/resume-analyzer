const pdfParse = require('pdf-parse');
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');

const app = express();
app.use(cors());

const upload = multer({ dest: 'uploads/' });

app.get('/', (req, res) => {
  res.send('API working');
});

app.post('/upload', upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).send('No file uploaded');
    }

    const filePath = req.file.path;
    const buffer = fs.readFileSync(filePath);

    let text = "";

    // ✅ Extract text
    if (req.file.mimetype === 'application/pdf') {
      const data = await pdfParse(buffer);
      text = data.text;
    } else {
      text = buffer.toString();
    }

    // 🔥 Skill list
    const skillsList = [
      "javascript", "angular", "node", "react",
      "python", "java", "html", "css", "mongodb",
      "express", "typescript"
    ];

    // ✅ Found skills
    const foundSkills = skillsList.filter(skill => {
      const regex = new RegExp(`\\b${skill}\\b`, "i");
      return regex.test(text);
    });

    // ❗ Missing skills
    const missingSkills = skillsList.filter(skill =>
      !foundSkills.includes(skill)
    );

    // ✅ Score
    const score = foundSkills.length * 10;

    console.log("Skills Found:", foundSkills);
    console.log("Missing Skills:", missingSkills);

    // ✅ Response
    res.json({
      extractedText: text,
      skills: foundSkills,
      missingSkills: missingSkills,
      score: score,
      role: "Full Stack Developer"
    });

  } catch (error) {
    console.error(error);
    res.status(500).send('Error processing file');
  }
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});