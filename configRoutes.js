const phonesR = require("./phones");

exports.routesInit = (app) => {
  app.use("/phones", phonesR);
};
