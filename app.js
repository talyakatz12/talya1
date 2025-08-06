const express = require("express");
const app = express();
const { routesInit } = require("./configRoutes");

routesInit(app);

const port = 3001;
app.listen(port, () => {
  console.log("Server is running on port", port);
});
