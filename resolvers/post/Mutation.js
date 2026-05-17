import postModel from "../../models/post.js";

const postMutation = {
  addPost: async (_,{post},context) => {
    console.log("user id",context.user.id);
    if(!context.user.id){
        throw new Error('Plz Login First')
    }
    post.userId=context.user.id
    return await postModel.create(post)
  },
};
export default postMutation;
