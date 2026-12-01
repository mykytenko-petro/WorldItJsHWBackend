import type { Request, RequestHandler } from "express";
import type { ZodType } from "zod";

interface ValidationSchemas {
    body?: ZodType;
    params?: ZodType;
    query?: ZodType;
}

export function createValidate(schemas: ValidationSchemas): RequestHandler {
    return async (req, res, next) => {
        const errors: Record<string, unknown> = {};

        if (schemas.body) {
            const result = await schemas.body.safeParseAsync(req.body);
            if (!result.success) {
                errors["body"] = result.error.issues;
            } else {
                req.body = result.data;
            }
        }

        if (schemas.params) {
            const result = await schemas.params.safeParseAsync(req.params);
            if (!result.success) {
                errors["params"] = result.error.issues;
            } else {
                req.params = result.data as Request["params"];
            }
        }

        if (schemas.query) {
            const result = await schemas.query.safeParseAsync(req.query);
            if (!result.success) {
                errors["query"] = result.error.issues;
            } else {
                Object.assign(req.query, result.data);
            }
        }

        if (Object.keys(errors).length > 0) {
            res.status(422).json({ errors });
            return;
        }

        next();
    };
}
