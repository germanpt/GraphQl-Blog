import userModel from "../../models/user.js";

const userQuery = {
  users: async () => {
    return await userModel.find();
  },
  user: async (_,{_id}) => {
    return await userModel.findOne({_id})
  },
};

export default userQuery;
