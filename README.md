# Travlr Getaways Full Stack Application

This repository contains my CS-465 full stack web application project for Travlr Getaways. The project was built using the MEAN stack, which includes MongoDB, Express, Angular, and Node.js. The application includes a public customer-facing website, a REST API, a MongoDB database, an Angular admin single-page application, and admin login authentication using JSON Web Tokens.

## Architecture

For this project, I used more than one type of frontend development. The customer-facing side uses Express, server-side routes, controllers, and Handlebars views. This side of the application renders pages from the server and displays trip information for public users.

The admin side uses Angular as a single-page application. Angular is organized differently from the Express side because it uses components, services, models, and routes. The Angular admin site includes the trip listing, trip card, add trip, edit trip, and login features. This made the admin side more interactive than the customer-facing pages.

The backend uses MongoDB because the trip data works well as document-based data. Each trip has fields such as code, name, length, start date, resort, price per person, image, and description. MongoDB stores this information as documents, and Mongoose helps define the schema and connect the database to the Express API.

## Functionality

JSON is different from JavaScript because JSON is a data format, while JavaScript is a programming language. JSON uses key-value pairs to send data between the frontend and backend. In this project, JSON helped connect the Angular frontend, the Express API, and the MongoDB database. The API returned trip records as JSON, and the Angular app used that data to display trip cards and fill out forms.

I refactored the project several times during the course. The project started as static HTML pages and was later changed to use Express routes, controllers, and Handlebars templates. The trip data was also moved from a local JSON file into MongoDB. Later, the Angular admin site was added so trips could be viewed, added, and updated through the REST API.

Reusable UI components were helpful because the same trip card layout could be used for every trip. Instead of repeating the same HTML over and over, Angular could use the trip card component with different trip data. This makes the code easier to update and maintain.

## Testing

I tested the application by running the Express backend and Angular frontend at the same time. I tested GET requests by opening the trip listing page and checking that trip records from MongoDB appeared in the Angular cards. I tested POST requests by adding a new trip through the Add Trip form and confirming that the new trip appeared in the list. I tested PUT requests by editing a trip and confirming that the updated information appeared in the Angular list and API output.

I also tested the API endpoints with Postman. The main endpoints included retrieving all trips, retrieving one trip by trip code, registering a user, logging in, adding a trip, and updating a trip. After authentication was added, testing became more complicated because protected routes required a valid token. Requests without a token were blocked with a 401 error, while requests with a valid Bearer token were allowed. This helped me understand how methods, endpoints, and authentication work together in a full stack application.

## Reflection

This course helped me understand how the different parts of a full stack application work together. Before this project, I did not have much experience connecting the frontend, backend, API, and database into one working application. By building Travlr Getaways, I practiced using Node.js, Express, MongoDB, Mongoose, Angular, REST APIs, Postman, and authentication.

The biggest skill I gained was understanding how data moves through a full stack application. A user interacts with the frontend, the frontend sends a request to the API, the backend processes the request, MongoDB stores or retrieves the data, and the result is sent back to the frontend. I also learned that security changes how an application has to be tested because some endpoints should only work for authenticated users.

Overall, this project helped me see how much work goes into a full stack application. I had to work through the server, database, API, Angular frontend, and authentication instead of only focusing on one part. I still have more to learn, but I feel more comfortable understanding how these pieces connect and how I could build on this type of project in the future.