import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine","ejs");
// Step 1: Make sure that when a user visits the home page,
//   it shows a random activity.You will need to check the format of the
//   JSON data from response.data and edit the index.ejs file accordingly.
app.get("/", async (req, res) => {
  try {
    const response = await axios.get("https://bored-api.appbrewery.com/random");
    const result = response.data;

    res.render("index.ejs", {
      data: result,
      showMain: false, // 👉 show landing screen on first load
    });
  } catch (error) {
    res.render("index.ejs", {
      error: "Failed to fetch activity.",
      showMain: false,
    });
  }
});

app.post("/", async (req, res) => {
  try {
    console.log(req.body);
    const type = req.body.type;
    const participants = req.body.participants;
    const response = await axios.get(`https://bored-api.appbrewery.com/filter?type=${type}&participants=${participants}`);
    const result = response.data;
    console.log(result);

    // 👉 Render index.ejs and tell it: “skip landing screen”
    res.render("index.ejs", {
      data: result[Math.floor(Math.random() * result.length)],
      showMain: true,
    });
  } catch (error) {
    console.error("Failed to make request:", error.message);
    res.render("index.ejs", {
      error: "No activities that match your criteria.",
      showMain: true, // 🧠 even in error, skip landing screen
    });
  }
});
app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});
