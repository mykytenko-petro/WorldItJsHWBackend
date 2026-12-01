import { type RequestHandler, Router } from "express";
import {
    createPostBodySchema,
    getPostByIdParamsSchema,
    getPostsQuerySchema,
} from "../transport/post/dto/validation";
import type { PostHandlerContract } from "../transport/post/handlers/post.types";
import { createValidate } from "../transport/shared/middleware/validate";

export function createPostRouter(
    handler: PostHandlerContract,
    requireAuth: RequestHandler,
) {
    const postRouter = Router();

    postRouter.get(
        "/posts",
        createValidate({ query: getPostsQuerySchema }),
        handler.getAllPosts,
    );
    postRouter.get(
        "/posts/:id",
        createValidate({ params: getPostByIdParamsSchema }),
        handler.getPostById as unknown as RequestHandler,
    );
    postRouter.post(
        "/posts",
        requireAuth,
        createValidate({ body: createPostBodySchema }),
        handler.createPost,
    );

    return postRouter;
}
