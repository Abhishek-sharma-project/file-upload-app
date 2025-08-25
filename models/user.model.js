const mongooose = require("mongoose");

const userSchema = new mongooose.Schema({
  username: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    minlength: [3, "Username must be at least 3 characters long"],
  },
  email: {
    type: String,
    require: true,
    trim: true,
    lowercase: true,
    minlength: [13, "Email must be at leats 13 characters long"],
  },
  password: {
    type: String,
    required: true,
    minlength: [5, "Passowrd must be at least 5 characters long"],
  },
});

const user = mongooose.model("user", userSchema);
module.exports = user;
