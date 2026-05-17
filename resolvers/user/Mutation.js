import userModel from "../../models/user.js";
import bcrypt from "bcrypt";
import { GraphQLError } from "graphql";
import jwt from "jsonwebtoken";

const userMutation = {
  register: async (_, args) => {
    console.log("args", args);
    return await userModel.create(args.user);
  },
  login: async (_, { user: { email, password } }, { res }) => {
    if (!email || !password) {
      throw new GraphQLError("Plz Provide Email and password", {
        extensions: {
          http: { status: 400 },
        },
      });
    }
    let user = await userModel.findOne({ email });
    if (!user) {
      throw new GraphQLError("Invalid Email or password", {
        extensions: {
          http: { status: 401 },
        },
      });
    }

    let isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      throw new GraphQLError("Invalid Email or password", {
        extensions: {
          http: { status: 401 },
        },
      });
    }

    let token = jwt.sign({ id: user._id, name: user.name }, process.env.SECRET);

    res.setHeader("Set-Cookie", `token=${token}`);
    return token;
  },
};
export default userMutation;
