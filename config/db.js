import mongoose from "mongoose";
const conncetDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URL);
    console.log(`connect to database ${conn.connection.host}`);
  } catch (error) {
    console.log(`Error in mongoDB ${error}`);
  }
};
export default conncetDB;
