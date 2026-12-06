import mongoose from "mongoose";
const schema = new mongoose.Schema({
  _id: String,
  title: String,
  completed: { type: Boolean, default: false },
},
{ collection: "todos" });
export default schema;
