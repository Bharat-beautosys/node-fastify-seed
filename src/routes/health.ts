import { FastifyInstance, FastifyPluginOptions } from "fastify";
import { getCache, setCache } from "../utils/cache";

export default async function healthRoutes(
  fastify: FastifyInstance,
  options: FastifyPluginOptions
) {
  fastify.get("/health", async () => {
    // 🔹 Check cache first
    const cached = await getCache<{ status: string; uptime: number }>("health");
    if (cached) {
      return { ...cached, cached: true }; // flag to show response came from cache
    }

    // 🔹 Generate fresh response
    const response = { status: "ok", uptime: process.uptime() };

    // 🔹 Store in Redis (cache for 10 seconds)
    await setCache("health", response, 10);

    return { ...response, cached: false };
  });
}
