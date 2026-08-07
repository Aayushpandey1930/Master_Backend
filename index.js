const express = require("express");
const app = express();
const path = require("path");
const fs = require("fs");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

 app.get("/", function(req, res)  {
       fs.readdir("./files", (err, files) => {
    if (err) {
        return res.status(500).send("Unable to read files");
    }

    res.render("index", { files });
});
 });

  app.post("/create", function(req, res) {
    fs.writeFile(
        `./files/${req.body.title.split(" ").join("-")}.txt`,
        req.body.description,
        (err) => {
            if (err) {
                console.error(err);
                return res.status(500).send("Error creating file");
            }

            res.redirect("/");
        }
    );
});

 app.listen(3000, function() {
        console.log("Server is running on port 3000");
 });
  