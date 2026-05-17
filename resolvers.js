import postModel from "./models/post.js";
import userModel from "./models/user.js";
import postMutation from "./resolvers/post/Mutation.js";
import postQuery from "./resolvers/post/Query.js";
import userMutation from "./resolvers/user/Mutation.js";
import userQuery from "./resolvers/user/Query.js";

const resolvers = {
  Query: {
    ...userQuery,
    ...postQuery,
    hello:()=>{
      return "hello from graphql"
    }
  },
  Mutation: {
    ...userMutation,
    ...postMutation,
  },
  Post: {
    user: async (parent) => {
      return await userModel.findOne({ _id: parent.userId });
    },
  },
  User: {
    posts: async (parent) => {
      return await postModel.find({ userId: parent.id });
    },
  },
};
export default resolvers;
