import { NotFoundError } from "../../../domain/shared/errors";
import type { PostServiceContract } from "../../../services/post/post.types";
import type { PostHandlerContract } from "./post.types";

export function createPostHandler(
    service: PostServiceContract,
): PostHandlerContract {
    return {
        async getAllPosts(req, res) {
            try {
                const { category, take } = req.query;
                const result = await service.getAllPosts(category, take);

                res.status(200).json(result);
            } catch {
                res.status(500).end();
            }
        },

        async getPostById(req, res) {
            try {
                const { id } = req.params;
                const result = await service.getPostById(id);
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

        async createPost(req, res) {
            try {
                const { title, content, authorId, categoryId } = req.body;

                const result = await service.createPost(
                    title,
                    content,
                    authorId,
                    categoryId,
                );

                res.status(201).json(result);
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
    };
}
