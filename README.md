# Travel Agency REST API

The main API service for a travel agency web application, built with Node.js and Express with MongoDB. Coursework for the Cloud Technologies module (MSc Computer Science, NTU), deployed on Azure App Service in a Docker container.

## What it does

- **Flights:** search flights, look one up by ID, and add new flights, with the airline logo fetched once at write time and stored with the flight data.
- **Bookings:** full booking management — list, get by ID, add, update and delete — stored in MongoDB.
- **Destinations:** images, weather, directions, nearby cuisine and nearby attractions for a place, by chaining external APIs. For example, `getNearByCuisine` takes only a location name, looks up its coordinates, then calls the nearby-cuisine API with those coordinates and filters the result before responding.
- **Currency conversion:** a gateway to the Java currency-conversion service running on Tomcat, for getting and updating exchange rates.

## Endpoints

- `/flight` — `search` (POST), `searchById?id=` (GET), `add` (POST)
- `/booking` — `getAll` (GET), `getById?id=` (GET), `add` (POST), `update` (PUT), `delete` (DELETE)
- `/place` — `?location=` (GET), `getImage?name=` (GET), `getWeather?location=` (GET), `getDirection?from=&to=` (GET), `getNearByCuisine?location=&radius=` (GET), `getNearByAttractions?location=&radius=` (GET)
- `/curConv` — `getList` (GET), `chgRate` (POST), `exchangeRate` (POST), `setCurrency` (POST), `getSelectedCurrency` (GET)

## Architecture

Two services run side by side: this Node.js API and a Java currency-conversion service on Tomcat, each in its own Docker container and deployed as a separate Azure App Service. MongoDB stores flight data, booking data and the selected currency. All external API keys live in a `.env` file and are used server-side only — never in the client app.

## Performance

Load-tested with JMeter. The first version called an external API for every airline logo on every search, which slowed responses badly. Moving the logo fetch to `/flight/add`, so logos are stored in the database once, improved throughput to about 77.7 requests per second with 1,000 concurrent users, all successful.

## Tech stack

Node.js, Express 4, Mongoose/MongoDB, Axios, dotenv, CORS, Docker

## Getting started

1. Clone the repository.
2. Create a `.env` file with your MongoDB connection string, port and external API keys.
3. Run `npm install`, then `npm start`. The API listens on the port in `.env` (default 3000).
