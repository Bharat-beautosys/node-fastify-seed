import Fastify from "fastify";
import Redis from "ioredis";
import rateLimit from "@fastify/rate-limit";

import userRoutes from "./routes/user";
import healthRoutes from "./routes/health";

import { query } from "./db";
import createUserRepository from "./repositories/user.repository";
import createUserService from "./services/user.service";
import createUserController from "./controller/user.controller";

const buildServer = () => {
  const fastify = Fastify({ logger: true });

  // 🔹 Redis client
  const redis = new Redis({
    host: "127.0.0.1", // change if using Docker/remote Redis
    port: 6379,
  });
  // 🔹 postgres
  fastify.register(import("./plugins/db"));

  // 🔹 Global Rate Limiter (applies to all routes)
  fastify.register(rateLimit, {
    redis,
    max: 10,
    timeWindow: "1 minute",
    keyGenerator: (req) => {
      // 🔑 Unique key per IP + route path
      return `${req.ip}:${req.routeOptions.url}`;
    },
    errorResponseBuilder: (req, context) => ({
      statusCode: 429,
      error: "Too Many Requests",
      message: `Rate limit exceeded for ${req.routeOptions.url}, retry in ${context.after}`,
    }),
  });

  // forming the dependency injection
  const userRepository = createUserRepository(query);
  const userService = createUserService(userRepository, redis);
  const userController = createUserController(userService);

  // register the routes
  fastify.register(healthRoutes, { prefix: "/api" });
  fastify.register(userRoutes, { userController, prefix: "/api" });

  return fastify;
};

const start = async () => {
  const server = buildServer();
  try {
    await server.listen({ port: 3000, host: "0.0.0.0" });
    console.log("🚀 Server running on http://localhost:3000");
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();

// import fastifyMongodb from "@fastify/mongodb";
// // 🔹 MongoDB
// fastify.register(fastifyMongodb, {
//   forceClose: true,
//   url: "mongodb://127.0.0.1:27017/mydb", // replace with Atlas URL if using cloud
// })
