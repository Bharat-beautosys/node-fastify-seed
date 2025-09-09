import { FastifyInstance, FastifyPluginOptions } from "fastify";

const userRoutes = async (
  fastify: FastifyInstance,
  options: FastifyPluginOptions
) => {
  const { userController } = options;

  fastify.post(
    "/users",
    {
      schema: {
        body: {
          type: "object",
          properties: {
            name: { type: "string" },
            email: { type: "string" },
            password: { type: "string" },
            role: { type: "string" },
          },
          required: ["name", "email", "password"],
        },
      },
    },
    userController.createUser
  );
  fastify.post(
    "/users/login",
    {
      schema: {
        body: {
          type: "object",
          properties: {
            email: { type: "string" },
            password: { type: "string" },
          },
          required: ["email", "password"],
        },
      },
    },
    userController.userLogin
  );
  fastify.get(
    "/users/:id",
    {
      schema: {
        params: { type: "object", properties: { id: { type: "number" } } },
      },
    },
    userController.getUserById
  );
  fastify.get("/users", userController.getAllUsers);
  fastify.delete(
    "/users/:id",
    {
      schema: {
        params: { type: "object", properties: { id: { type: "number" } } },
      },
    },
    userController.deleteUserById
  );
  fastify.put(
    "/users/:id",
    {
      schema: {
        params: { type: "object", properties: { id: { type: "number" } } },
        body: {
          type: "object",
          properties: {
            name: { type: "string" },
            email: { type: "string" },
            password: { type: "string" },
            role: { type: "string" },
          },
        },
      },
    },
    userController.updateUserById
  );
};

export default userRoutes;
