const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());

// Multer storage setup
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});
const allowedTypes = ['application/pdf', 'image/png', 'image/jpeg'];
const allowedExtensions = ['.pdf', '.png', '.jpg', '.jpeg'];
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.includes(file.mimetype) && allowedExtensions.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, PNG, and JPG files are allowed'));
    }
  },
});

const { exec } = require('child_process');

// Endpoint for file upload
app.post('/upload', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  // Run Python script to fix filename and wait for result
  const { exec } = require('child_process');
  exec('python3 ../fix_filenames.py', (err, stdout, stderr) => {
    let fixedName = req.file.originalname;
  
    const match = stdout.match(/LATEST_FILENAME:(.*)/);
    if (match && match[1]) {
      fixedName = match[1].trim();
    }
    if (err) {
      console.error('Filename fix error:', stderr);
    } else {
      console.log('Filename fix:', stdout);
    }

    setTimeout(() => {
      res.json({ message: 'File uploaded successfully', filename: encodeURIComponent(fixedName) });
    }, 100);
  });
});

// Endpoint to list files
app.get('/files', (req, res) => {
  fs.readdir(uploadDir, (err, files) => {
    if (err) return res.status(500).json({ error: 'Could not list files' });
    const fileList = files.map(filename => {
      const filePath = path.join(uploadDir, filename);
      let size = 0;
      try {
        size = fs.statSync(filePath).size;
      } catch (e) {}
      // Encode filename for safe transport (frontend will decode)
      return { filename: encodeURIComponent(filename), size };
    });
    res.json({ files: fileList });
  });
});

// Endpoint to download file
app.get('/files/:filename', (req, res) => {
  const decodedFilename = decodeURIComponent(req.params.filename);
  const filePath = path.join(uploadDir, decodedFilename);
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'File not found' });
  }
  res.download(filePath);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
