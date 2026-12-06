import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";
import model from "./model";
export default function Lab6(app) {
  const status = (req, res) => {
    const configured = !!process.env.DATABASE_CONNECTION_STRING;
    res.json({
      mongo: mongoose.connection.readyState === 1,
      readyState: mongoose.connection.readyState,
      database: mongoose.connection.name,
      connectionString: configured ? "configured" : "not set",
      note: configured ? "" : "DATABASE_CONNECTION_STRING not set, using localhost",
    });
  };
  const findTodos = async (req, res) => {
    const { completed } = req.query;
    if (completed !== undefined) {
      res.json(await model.find({ completed: completed === "true" }));
      return;
    }
    res.json(await model.find());
  };
  const findTodoById = async (req, res) => {
    res.json(await model.findById(req.params.id));
  };
  const createTodo = async (req, res) => {
    res.json(await model.create({ ...req.body, _id: uuidv4() }));
  };
  const updateTodo = async (req, res) => {
    await model.updateOne({ _id: req.params.id }, { $set: req.body });
    res.json(await model.findById(req.params.id));
  };
  const deleteTodo = async (req, res) => {
    res.json(await model.deleteOne({ _id: req.params.id }));
  };
  app.get("/lab6/status", status);
  app.get("/lab6/todos", findTodos);
  app.post("/lab6/todos", createTodo);
  app.get("/lab6/todos/:id", findTodoById);
  app.put("/lab6/todos/:id", updateTodo);
  app.delete("/lab6/todos/:id", deleteTodo);
}
