import { z } from "zod";

const INVALID_CREDENTIALS_MESSAGE = "Email and password are required.";
const INVALID_EMAIL_MESSAGE = "Email must be a valid email address.";

export const credentialsBodySchema = z.object(
    {
        email: z
            .string({ error: INVALID_CREDENTIALS_MESSAGE })
            .trim()
            .min(1, INVALID_CREDENTIALS_MESSAGE)
            .email(INVALID_EMAIL_MESSAGE),
        password: z
            .string({ error: INVALID_CREDENTIALS_MESSAGE })
            .min(1, INVALID_CREDENTIALS_MESSAGE),
    },
    { error: INVALID_CREDENTIALS_MESSAGE },
);
