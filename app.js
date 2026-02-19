import express from 'express';
const app = express();

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Port number
const PORT = 3002;

app.get('/' , (req, res) => {
    let user = {
        name: "Meo Meo Destroyer",
        color: "purple",
        food: "bun bo hue",
        grade: 3.9,
        age: 24,
        hobbies: ['gaming', 'sleeping', 'eating'],
        skincare: ['wash face', 'vitamint c serum', 'moisturizer']

    }
    res.render('home', { user });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});