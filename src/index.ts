import express from "express";

const app = express();

app.use(express.json());

app.post("<your_endpoint>", (req, res) => {

})

app.listen(6666, () => {
    console.log("Listening on 6666");
})

