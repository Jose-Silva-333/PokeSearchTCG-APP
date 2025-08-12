import express from "express";
import axios from "axios";

const app = express();
const port = 3000;
const API_URL = "https://api.tcgdex.net/v2";

app.use(express.static("public"));

app.get("/search", async (req, res) => {
    const cardName = req.query.search;
    const page = parseInt(req.query.page) || 1;
    try {
        const result = await axios.get(`${API_URL}/en/cards`, {
            params: {
                name: cardName,
                "image": "notnull:",
                "pagination:itemsPerPage": 8,
                "pagination:page": page
            }
        });
        res.render("search.ejs", {
            search: cardName,
            cards: result.data,
            currentPage: page
        });
    }
    catch (error) {
        console.log(error.response.data);
        res.status(500);
    }
});

app.get("/details/:id", async (req, res) => {
    const cardId = req.params.id;
    try {
        const result = await axios.get(`${API_URL}/en/cards/${cardId}`);
        res.render("card-details.ejs", { card: result.data });
    }
    catch (error) {
        console.log(error.response.data);
        res.status(500);
    }
});

app.get("/", async (req, res) => {
    try {
        const result = await axios.get(`${API_URL}/en/cards`, {
            params: {
                "image": "notnull:"
            }
        });
        const data = result.data;
        var selection = []
        for( let i = 0; i < 8; i++){
            selection.push(data[Math.floor(Math.random() * data.length)]);
        }
        res.render("index.ejs", { cards: selection, cardsNumber: data.length });
    }
    catch (error) {
        console.log(error.response.data);
        res.status(500);
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}.`);
});