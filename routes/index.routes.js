const express = require("express");
const uploads = require("../config/multer.config");
const router = express.Router();
const fileModel = require("../models/files.model");
const authMiddleware = require("../middlewares/auth");
const path = require("path");

router.get("/home", authMiddleware, async (req, res) => {
  let userFiles = await fileModel.find({
    user: req.user.userId,
  });

  res.render("home", {
    files: userFiles,
  });
});

router.post(
  "/upload",
  authMiddleware,
  uploads.single("file"),
  async (req, res) => {
    const newFile = await fileModel.create({
      path: req.file.path,
      originalName: req.file.originalname,
      user: req.user.userId,
    });
    res.json(newFile);
  }
);

router.get("/download/:id", authMiddleware, async (req, res) => {
  try {
    const loggedInUserId = req.user.userId;
    const fileId = req.params.id;

    const file = await fileModel.findOne({
      _id: fileId,
      user: loggedInUserId,
    });

    if (!file) {
      return res
        .status(404)
        .json({ message: "File not found or unauthorized" });
    }
    const fullPath = path.join(__dirname, "..", file.path);

    return res.download(fullPath, file.originalName);
  } catch (error) {
    console.error("Download error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
