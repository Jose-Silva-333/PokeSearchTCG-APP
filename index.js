import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
const API_URL = "https://api.tcgdex.net/v2";

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.post("/search", async (req, res) => {
    const cardName = req.body.search;
    try {
        const result = await axios.get(API_URL + "/en/cards?name=" + cardName + "&image=notnull:&pagination:itemsPerPage=9&pagination:page=1");
        res.render("search.ejs", {
            search: cardName,
            cards: result.data
        });
    }
    catch (error) {
        console.log(error.response.data);
        res.status(500);
    }
})

app.get("/details/:id", async (req, res) => {
    const cardId = req.params.id;
    try {
        const result = await axios.get(API_URL + "/en/cards/" + cardId);
        res.render("card-details.ejs", { card: result.data });
    }
    catch (error) {
        console.log(error.response.data);
        res.status(500);
    }
})

app.get("/", async (req, res) => {
    try {
        const result = await axios.get(API_URL + "/en/cards?image=notnull:");
        const data = result.data;
        var selection = []
        for( let i = 0; i < 9; i++){
            selection.push(data[Math.floor(Math.random() * data.length)]);
        }
        res.render("index.ejs", { cards: selection });
    }
    catch (error) {
        console.log(error.response.data);
        res.status(500);
    }
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}.`);
});