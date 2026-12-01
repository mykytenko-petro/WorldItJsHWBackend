import { z } from "zod";

const INVALID_ID_MESSAGE = "Route parameter 'id' must be a positive integer.";
const INVALID_CATEGORY_NAME_MESSAGE =
    "Category 'name' must be a non-empty string.";

export const getCategoryByIdParamsSchema = z.object({
    id: z.coerce
        .number({ error: INVALID_ID_MESSAGE })
        .int(INVALID_ID_MESSAGE)
        .gt(0, INVALID_ID_MESSAGE),
});

export const createCategoryBodySchema = z.object(
    {
        name: z
            .string({ error: INVALID_CATEGORY_NAME_MESSAGE })
            .trim()
            .min(1, INVALID_CATEGORY_NAME_MESSAGE),
    },
    { error: INVALID_CATEGORY_NAME_MESSAGE },
);
