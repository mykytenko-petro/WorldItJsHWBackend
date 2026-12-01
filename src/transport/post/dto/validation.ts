import { z } from "zod";

const INVALID_CATEGORY_MESSAGE =
    "Query parameter 'category' must be a non-empty string.";
const INVALID_TAKE_TYPE_MESSAGE =
    "Query parameter 'take' must be a valid number or string.";
const INVALID_TAKE_VALUE_MESSAGE =
    "Query parameter 'take' must be a positive integer and not bigger than 2.";
const INVALID_ID_MESSAGE = "Route parameter 'id' must be a positive integer.";
const INVALID_POST_BODY_MESSAGE =
    "Invalid payload. 'title' and 'content' are required non-empty strings, and 'authorId' and 'categoryId' must be positive integers.";

export const getPostsQuerySchema = z.object({
    category: z
        .string({ error: INVALID_CATEGORY_MESSAGE })
        .trim()
        .min(1, INVALID_CATEGORY_MESSAGE)
        .optional(),
    take: z.coerce
        .number({ error: INVALID_TAKE_TYPE_MESSAGE })
        .int(INVALID_TAKE_VALUE_MESSAGE)
        .gt(0, INVALID_TAKE_VALUE_MESSAGE)
        .max(2, INVALID_TAKE_VALUE_MESSAGE)
        .optional(),
});

export const getPostByIdParamsSchema = z.object({
    id: z.coerce
        .number({ error: INVALID_ID_MESSAGE })
        .int(INVALID_ID_MESSAGE)
        .gt(0, INVALID_ID_MESSAGE),
});

const requiredPostText = () =>
    z
        .string({ error: INVALID_POST_BODY_MESSAGE })
        .trim()
        .min(1, INVALID_POST_BODY_MESSAGE);

const requiredPositiveInt = () =>
    z
        .number({ error: INVALID_POST_BODY_MESSAGE })
        .int(INVALID_POST_BODY_MESSAGE)
        .gt(0, INVALID_POST_BODY_MESSAGE);

export const createPostBodySchema = z.object(
    {
        title: requiredPostText(),
        content: requiredPostText(),
        authorId: requiredPositiveInt(),
        categoryId: requiredPositiveInt(),
    },
    { error: INVALID_POST_BODY_MESSAGE },
);
