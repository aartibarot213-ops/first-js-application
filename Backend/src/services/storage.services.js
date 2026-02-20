// if this is not fix that which service we are going to use today or in future, store it into a "services>storage.sevices.js"

const { ImageKit } = require("@imagekit/nodejs")

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
})

async function uploadFile(buffer) {

    console.log(buffer);


    const result = await imagekit.files.upload({
        file: buffer.toString("base64"),
        fileName: "image.jpg"
    })

    return result;

}

module.exports = uploadFile;