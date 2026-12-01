export interface GetPostsQuery {
    category?: string;
    take?: number;
}

export interface GetPostByIdParams {
    id: number;
}

export interface CreatePostBody {
    title: string;
    content: string;
    authorId: number;
    categoryId: number;
}
