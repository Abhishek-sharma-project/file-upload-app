const mongooose = require("mongoose");

function connectToDB() {
  mongooose.connect(process.env.MONGO_URI).then(() => {
    console.log("connected to db");
  });
}

module.exports = connectToDB;
