const mongooose = require("mongoose");

const fileSchema = new mongooose.Schema({
  path: {
    type: String,
    required: [true, "Path is required"],
  },
  originalName: {
    type: String,
    required: [true, "Originalname is required"],
  },
  user: {
    type: mongooose.Schema.Types.ObjectId,
    ref: "user",
    required: [true, "User is required"],
  },
});

const file = mongooose.model("file", fileSchema);
module.exports = file;
