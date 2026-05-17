import { promisify } from "util";
import jwt from "jsonwebtoken";
import cookie from 'cookie'

export async function checkAuth(req) {
  try {

    let cookies=cookie.parse(req.headers.cookie || "")
    let token=cookies.token

    if (!token) {
      return {};
    }
    
    else {
      var decoded = await promisify(jwt.verify)(
        token,
        process.env.SECRET
      );
      console.log('decode ',decoded);
      return decoded;
    }
  } catch (err) {
    return {};
  }
}
