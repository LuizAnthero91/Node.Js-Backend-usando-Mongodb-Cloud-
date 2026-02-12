import mongoose, { mongo } from "mongoose";

async function conectaNaDatabase() {
    mongoose.connect(process.env.DB_CONNECTION_STRING);
    return mongoose.connection;

   
};

     export default conectaNaDatabase;




//mongodb+srv://luiz123:<luiz123>@cluster0.xjub7jj.mongodb.net/?appName=Cluster0