import fp from "fastify-plugin";
import { AppDataSource } from "../db/data-source";

export default fp(async (fastify) => {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
      fastify.log.info("Database connected ✅");
    }
    fastify.decorate("db", AppDataSource);
  } catch (err: any) {
    fastify.log.error("Database connection failed ❌", err);
    process.exit(1);
  }
});

declare module "fastify" {
  interface FastifyInstance {
    db: typeof AppDataSource;
  }
}
