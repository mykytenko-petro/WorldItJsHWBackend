import { type RequestHandler, Router } from "express";
import {
    createCategoryBodySchema,
    getCategoryByIdParamsSchema,
} from "../transport/categories/dto/validation";
import type { CategoriesHandlerContract } from "../transport/categories/handlers/categories.types";
import { createValidate } from "../transport/shared/middleware/validate";

export function createCategoriesRouter(handler: CategoriesHandlerContract) {
    const categoriesRouter = Router();

    categoriesRouter.get("/categories", handler.getAllCategories);
    categoriesRouter.get(
        "/categories/:id",
        createValidate({ params: getCategoryByIdParamsSchema }),
        handler.getCategoryById as unknown as RequestHandler,
    );
    categoriesRouter.post(
        "/categories",
        createValidate({ body: createCategoryBodySchema }),
        handler.createCategory,
    );

    return categoriesRouter;
}
