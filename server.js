const express = require("express");
const app = express();

app.use(express.json());
const notificationRoutes = require("./routes/notificationRoutes");
app.use("/api", notificationRoutes);
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});