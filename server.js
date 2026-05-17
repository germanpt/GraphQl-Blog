import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { connectToDatabase } from "./db.connection.js";
import { checkAuth } from "./auth.js";
import resolvers from  "./resolvers.js"
import typeDefs from "./schema.js";

await connectToDatabase();

const server = new ApolloServer({
  typeDefs: typeDefs,
  resolvers: resolvers,
  formatError:(err)=>{
    return err.message
  }
});
const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
  context: async ({ req ,res}) => {
    let user = await checkAuth(req);
    return { user ,res,req};
  },
});
console.log(`🚀  Server ready at: ${url}`);
