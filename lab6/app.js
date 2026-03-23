const express = require("express");
const app = express();

const productRoutes = require("./routes/productRoutes");

app.set("view engine", "ejs");

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// routes
app.use("/", productRoutes);

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});