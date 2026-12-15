const express = require('express');
const path = require('path');

const app = express();

const PORT = 3000;

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:5000';

// Read JSON data
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, 'public')));


// API route
app.post('/api/add', async (req, res) => {

    try {

        // Send request to Flask backend
        const response = await fetch(`${BACKEND_URL}/add`, {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify(req.body)

        });

        const data = await response.json();

        // Return Flask response to browser
        res.status(response.status).json(data);

    }

    catch (error) {

        console.log(error);

        res.status(502).json({
            error: 'Backend connection failed'
        });

    }

});


// Start Express server
app.listen(PORT, '0.0.0.0', () => {

    console.log(`Frontend running on port ${PORT}`);

});