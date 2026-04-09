import { Request, Response } from "express";
import * as service from "./category.service";

// CREATE
export const createCategory = async (req: Request, res: Response) => {
  const data = await service.createCategory(req.body);
  res.status(201).json(data);
};

// GET
export const getCategories = async (_req: Request, res: Response) => {
  const data = await service.getCategories();
  res.json(data);
};

// UPDATE
export const updateCategory = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const data = await service.updateCategory(id, req.body);
  res.json(data);
};

// DELETE
export const deleteCategory = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  await service.deleteCategory(id);
  res.json({ message: "Deleted successfully" });
};