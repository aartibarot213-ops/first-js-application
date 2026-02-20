const express = require("express");
const multer = require("multer");  // now post API data in coming from form-data(file) and not from raw data, thats why express middleware can't read the input that's why we need "multer" middleware
const uploadFile = require("./services/storage.services");
const postModel = require("./models/post.model");

const app = express();
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() })


//---------post---------
app.post ("/create-post", upload.single("image"), async (req, res) => {

    console.log(req.body);
    console.log(req.file);

    const result = await uploadFile(req.file.buffer)

    const post = await postModel.create({
        image:result.url,
        caption: req.body.caption
    })

    return res.status(201).json({
        message: "Post created sucessfully",
        post
    })

})

//--------get---------

app.get("/posts", async (req, res) => {
    const posts = await postModel.find()

    return res.status(200).json({
        message: "Post fetched sucessfully",
        posts
    })
})


module.exports = app;
