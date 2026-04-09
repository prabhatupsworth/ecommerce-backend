import { Router } from "express";
import * as controller from "./category.controller";

const router = Router();

router.post("/", controller.createCategory);
router.get("/", controller.getCategories);
router.put("/:id", controller.updateCategory);
router.delete("/:id", controller.deleteCategory);

export default router;