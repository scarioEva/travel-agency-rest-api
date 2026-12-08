const express = require("express");
const app = express();
const cors = require("cors");
// const fs = require("fs");
require("dotenv/config");

// Fail fast with a clear message if a required variable is missing,
// instead of failing later with a cryptic error from the database or an API.
if (!process.env.MONGO_URI) {
  console.error(
    "Missing required environment variable: MONGO_URI. Copy .env.example to .env and fill in your values, or set it in your deployment environment."
  );
  process.exit(1);
}
const optionalEnv = [
  "UNSPLASH_KEY",
  "MAPQUEST_KEY",
  "FLICKR_KEY",
  "OPEN_WEATHER_KEY",
  "LOCATION_IQ_KEY",
  "RAPID_API_KEY",
  "NINJA_KEY",
  "NINJA_URL",
];
const missingEnv = optionalEnv.filter((key) => !process.env[key]);
if (missingEnv.length > 0) {
  console.warn(
    `Warning: missing environment variables: ${missingEnv.join(", ")}. The features that use them will fail until they are set.`
  );
}

const flightRoute = require("./routes/flights");
const bookingRoute = require("./routes/booking");
const placeRoute = require("./routes/place");
const curConvRoute = require("./routes/curConv");

const { error } = require("console");

app.use(cors());
app.use(express.json());

app.get("/", async (req, res) => {
  res?.send("N1202438_Akhil_Ashokan");
});

app.use("/flight", flightRoute);

app.use("/booking", bookingRoute);

app.use("/place", placeRoute);

app.use("/curConv", curConvRoute);

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`port listening on ${port}`);
});
