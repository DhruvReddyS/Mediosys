import Redis from "ioredis";

const globalForRedis = globalThis as unknown as {
  redis: Redis | undefined;
};

function createRedisClient(): Redis {
  const redisUrl = process.env.REDIS_URL;

  if (!redisUrl) {
    throw new Error(
      "Please define the REDIS_URL environment variable inside .env.local"
    );
  }

  const client = new Redis(redisUrl, {
    maxRetriesPerRequest: 3,
    retryStrategy(times) {
      if (times > 3) {
        console.error("[Redis] Max retries reached. Giving up.");
        return null;
      }
      const delay = Math.min(times * 200, 2000);
      return delay;
    },
    lazyConnect: true,
  });

  client.on("connect", () => {
    console.log("[Redis] Connected successfully");
  });

  client.on("error", (error) => {
    console.error("[Redis] Connection error:", error);
  });

  client.on("close", () => {
    console.warn("[Redis] Connection closed");
  });

  return client;
}

export const redis = globalForRedis.redis ?? createRedisClient();

if (process.env.NODE_ENV !== "production") globalForRedis.redis = redis;
