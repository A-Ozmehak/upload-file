# upload-file

A fullstack application for uploading, downloading, and displaying files (PDF, PNG, JPG) with support for Swedish characters in filenames. The app consists of a React frontend and an Express.js backend. Uploaded files are automatically corrected for encoding issues using a Python script.

---

# Original Instructions

upload files from desktop to backend

## Instructions Frontend

In the frontend you should be able to upload files from your computer and send them to your backend.
The frontend should also be able to display the files in some way that you should be able to download them.
eg: small icons based on the format that are clickable in a button.
You can limit the file type to images(pdf, png, jpg) or whatever you like, the important part is that it works to: display them in anyway, download them, and upload them.

## Instructions Backend

GET request to fetch file(s).
POST request to upload file.
The backend can eather save the files in a specific folder, or keep them in memory during run time.

Implementing more functionallity is not necessary, but you are welcome to do so.

## Stack

use React for the frontend, and Express.js for the backend.
If you want to add other packages thats fine, but those two are mandatory.

### How?

download the git repo and branch out to your own branch. when you are done please update readme if there are any specific instructions to start the app, then create a pull request and set me as the assinge.

### Questions?

Feel free to contact me if any questions arise, or if you want to talk something over :D

# GOOD LUCK!

---

## Installation

### Frontend
- Navigate to the `frontend` folder:
  ```bash
  cd frontend
  npm install
  npm run dev
  ```
- The app will start on `http://localhost:5173` (default Vite port).

### Backend
- Navigate to the `backend` folder:
  ```bash
  cd backend
  npm install
  node index.js
  ```
- The backend will run on `http://localhost:3000` (default Express port).

### Python Script
- The backend automatically runs `fix_filenames.py` after each upload to correct encoding issues in filenames (especially for Swedish characters).
- Make sure Python 3 is installed on your system.

## Features Implemented

- Upload files (PDF, PNG, JPG) from frontend to backend
- Files are saved in the `uploads` folder in the backend
- Display uploaded files with icons, filename and file size
- Download files from the frontend
- Restrict uploads to allowed file types
- Automatic correction of encoding errors in filenames (e.g., Swedish characters å, ä, ö)
- Backend integration with Python script for filename correction
- Success message in frontend shows the correct filename after upload

## Stack

- React (frontend, Vite setup)
- Express.js (backend)
- Multer (file upload middleware)
- Python 3 (for filename correction script)

## How to use

1. Clone the repository:
   ```bash
   git clone <repo-url>
   ```
2. Follow the installation steps above for both frontend and backend.
3. Upload files using the web interface. Filenames with Swedish characters will be automatically corrected.

## Questions?

Feel free to contact me if any questions arise, or if you want to talk something over :D

# GOOD LUCK!
