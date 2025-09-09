import { ZodError } from "zod";

/**
 * validate(schema)
 * Example:
 *   router.post("/signup", validate(signupSchema), signup);
 *
 * The schema should be a Zod object with { body, query, params } keys.
 */
export const validate = (schema) => (req, res, next) => {
  try {
    schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    next();
  } catch (err) {
    if (err instanceof ZodError) {
      return res.status(400).json({
        error: "Validation failed",
        details: err.errors.map((e) => ({
          path: e.path.join("."),
          message: e.message,
        })),
      });
    }
    next(err);
  }
};
