import postModel from "../../models/post.js";

const postQuery = {
  posts: async () => {
    return await postModel.find();
  },
  post: async (_, { _id }) => {
    return await postModel.findOne({ _id });
  },
};
export default postQuery;
