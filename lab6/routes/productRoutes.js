const express = require("express");
const router = express.Router();
const controller = require("../controllers/productController");
const multer = require("multer");

const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, "public/images");
    },
    filename: function(req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage: storage });

router.get("/", controller.index);

router.post("/add", upload.single("image"), controller.create);

router.get("/delete/:id", controller.delete);

router.get("/product/:id", controller.detail);

module.exports = router;