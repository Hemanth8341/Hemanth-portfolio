const express = require('express');
const cors = require('cors');
const data = require('./data');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Profile route returning full resume datasets
app.get('/api/profile', (req, res) => {
    res.json({
        profile: data.profile,
        education: data.education,
        experience: data.experience,
        positionsOfResponsibility: data.positionsOfResponsibility,
        skills: data.skills,
        additionalStrengths: data.additionalStrengths,
        achievements: data.achievements,
        certifications: data.certifications
    });
});

// Projects route
app.get('/api/projects', (req, res) => {
    res.json(data.projects);
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
