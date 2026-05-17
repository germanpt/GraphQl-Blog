const typeDefs = `#graphql
   type Query{
        hello:String
        users:[User]!
        user(_id:ID!):User
        posts:[Post]
        post(_id:ID!):Post
    }

    type Mutation{
        register(user:UserInput):User
        login(user:UserInput):String
        addPost(post:PostInput):Post
    }
    
    type User{
        id:ID
        name:String
        email:String
        password:String
        posts:[Post]
    }
    type Post{
        id:ID
        content:String!
        user:User
    }

    input UserInput{
        email:String
        password:String
        name:String
    }
    input PostInput{
        content:String!
    }

`;
export default typeDefs;
