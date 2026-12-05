# Deploy on Render

The project needs a MongoDB database and two environment variables before it can run on Render.

1. Create a MongoDB Atlas database and copy its connection string.
2. Push this project to the team's GitHub repository.
3. In Render, create a new Web Service and connect the repository.
4. Set the build command to `npm install` and the start command to `npm start`.
5. Add `MONGO_URI` with the Atlas connection string and `JWT_SECRET` with a long random value in the Render environment settings.
6. Deploy the service. Open its Render URL and then update the Postman collection's `baseUrl` variable to that URL.
7. Run the requests in the Postman collection and save the results required for the course submission.

No live Render URL or Postman run results were included in the supplied files.
