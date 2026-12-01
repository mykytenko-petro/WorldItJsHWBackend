import { DuplicateError, NotFoundError } from "../../../domain/shared/errors";
import type { CategoriesServiceContract } from "../../../services/categories/categories.types";
import type { CategoriesHandlerContract } from "./categories.types";

export function createCategoriesHandler(
    service: CategoriesServiceContract,
): CategoriesHandlerContract {
    return {
        async getAllCategories(_, res) {
            const result = await service.getAllCategories();

            res.status(200).json(result);
        },

        async getCategoryById(req, res) {
            try {
                const { id } = req.params;
                const result = await service.getCategoryById(id);

                res.status(200).json(result);
            } catch (error) {
                if (error instanceof NotFoundError) {
                    res.status(404).json({
                        error: error.message,
                    });
                } else {
                    res.status(500).end();
                }
            }
        },

        async createCategory(req, res) {
            const { name } = req.body;

            try {
                const result = await service.createCategory(name);
                res.status(201).json(result);
            } catch (error) {
                if (error instanceof DuplicateError) {
                    res.status(409).json({
                        error: `category with name: ${name} exists`,
                    });
                } else if (error instanceof Error) {
                    res.status(500).json({
                        error: error.message,
                    });
                } else {
                    res.status(500).end();
                }
            }
        },
    };
}
