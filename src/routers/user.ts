import { type RequestHandler, Router } from "express";
import { createValidate } from "../transport/shared/middleware/validate";
import { credentialsBodySchema } from "../transport/user/dto/validation";
import type { UserHandlerContract } from "../transport/user/handlers/user.types";

export function createUserRouter(
    userHandler: UserHandlerContract,
    requireAuth: RequestHandler,
) {
    const userRouter = Router();

    userRouter.post(
        "/register",
        createValidate({ body: credentialsBodySchema }),
        userHandler.register,
    );
    userRouter.post(
        "/login",
        createValidate({ body: credentialsBodySchema }),
        userHandler.login,
    );
    userRouter.post("/refresh", userHandler.refresh);
    userRouter.get("/me", requireAuth, userHandler.me);
    userRouter.get("/logout", userHandler.logout);

    return userRouter;
}
