import { items } from "../models/item.js";
import { v4 as uuidv4 } from "uuid";

export const createItem = (req, res) => {
  const newItem = {
    id: uuidv4(),
    title: req.body.title,
    description: req.body.description,
    owner: req.user.id,
  };
  items.push(newItem);
  res.status(201).json(newItem);
};

export const getItems = (req, res) => {
  res.json(items);
};

export const getItem = (req, res) => {
  const item = items.find((i) => i.id === req.params.id);
  if (!item) return res.status(404).json({ error: "Not found" });
  res.json(item);
};

export const updateItem = (req, res) => {
  const item = items.find((i) => i.id === req.params.id);
  if (!item) return res.status(404).json({ error: "Not found" });
  if (item.owner !== req.user.id) return res.status(403).json({ error: "Not allowed" });

  item.title = req.body.title ?? item.title;
  item.description = req.body.description ?? item.description;

  res.json(item);
};

export const deleteItem = (req, res) => {
  const index = items.findIndex((i) => i.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Not found" });

  const item = items[index];
  if (item.owner !== req.user.id) return res.status(403).json({ error: "Not allowed" });

  items.splice(index, 1);
  res.json({ message: "Deleted" });
};
