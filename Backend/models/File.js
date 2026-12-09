const moongoose = require("mongoose");

const fileSchema = new moongoose.Schema({
    fileName : String,
    fileUrl : String,
    fileType : String,
    fileSize : String,
})

module.exports = moongoose.model('File',fileSchema);