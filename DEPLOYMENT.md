# Deploy on Render

The build succeeded, but the service stopped because `MONGO_URI` was not set.

1. Open the `student-` web service in Render and choose **Environment**.
2. Add `MONGO_URI` with the MongoDB Atlas connection string.
3. Add `JWT_SECRET` with a long random value.
4. Save the changes and redeploy the latest commit.
5. Wait for the service status to show **Live**. Copy the public service URL from the service page to share with your teacher.

Keep these values in Render's Environment settings. Do not add them to GitHub.
