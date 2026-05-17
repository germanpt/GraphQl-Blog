import  mongoose from 'mongoose'


var postSchema= mongoose.Schema({
    content:{
        type:String,
        minLength:[3,"content is less than 3 characters"],
        maxLength:250,
        required:true,

    },
    userId:{
        type:mongoose.SchemaTypes.ObjectId,
        ref:'User',
        required:true
    }
})


var postModel= mongoose.model('Post',postSchema)

export default postModel