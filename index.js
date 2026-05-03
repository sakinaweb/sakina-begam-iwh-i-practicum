require('dotenv').config();
const express = require('express');
const axios = require('axios');

const app = express();

app.set('view engine', 'pug');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS;

// 👇 Your custom object ID
const OBJECT_TYPE = '2-229128910';

/* -------------------------
ROUTE 1: HOMEPAGE
--------------------------*/
app.get("/", async (req, res) => {
    const url = `https://api.hubapi.com/crm/v3/objects/${OBJECT_TYPE}?limit=10`;

    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    };

    try {
        const resp = await axios.get(url, { headers });

        res.render("homepage", {
            title: "Homepage",
            data: resp.data.results
        });

    } catch (error) {
        console.error(error);
    }
});

/* -------------------------
ROUTE 2: FORM PAGE
--------------------------*/
app.get("/update-cobj", (req, res) => {
    res.render("updates", {
        title: "Update Custom Object Form | Integrating With HubSpot I Practicum"
    });
});

/* -------------------------
ROUTE 3: CREATE RECORD
--------------------------*/
app.post("/update-cobj", async (req, res) => {
    const url = `https://api.hubapi.com/crm/v3/objects/${OBJECT_TYPE}`;

    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    };

    const body = {
        properties: {
            name: req.body.name,
            breed: req.body.breed,
            age: req.body.age
        }
    };

    try {
        await axios.post(url, body, { headers });
        res.redirect("/");
    } catch (error) {
        console.error(error);
    }
});

/* -------------------------
START SERVER
--------------------------*/
app.listen(3000, () =>
    console.log('App running here: http://localhost:3000')
);