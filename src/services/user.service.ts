import { Redis } from "ioredis";

const userService = (userRepository: any, redis: Redis) => ({
  createUser: async (userData: any) => {
    const user = await userRepository.createUser(userData);
    await redis.set(`user:${user.id}`, JSON.stringify(user), "EX", 60);
    return user;
  },
  getUserByEmail: async (email: string) => {
    const cacheKey = `user:email:${email}`;
    const cachedUser = await redis.get(cacheKey);
    if (cachedUser) {
      console.log("Cache hit for user by email:", email);
      return JSON.parse(cachedUser);
    }
    const user = await userRepository.getUserByEmail(email);
    if (user) {
      await redis.set(cacheKey, JSON.stringify(user), "EX", 60);
    }
    return user;
  },
  getUserById: async (id: number) => {
    const cacheKey = `user:${id}`;
    const cachedUser = await redis.get(cacheKey);
    if (cachedUser) {
      console.log("Cache hit for user by ID:", id);
      return JSON.parse(cachedUser);
    }
    const user = await userRepository.getUserById(id);
    if (user) {
      await redis.set(cacheKey, JSON.stringify(user), "EX", 60);
    }
    return user;
  },
  getAllUsers: async () => {
    const cacheKey = `users:all`;
    const cachedUsers = await redis.get(cacheKey);
    if (cachedUsers) {
      console.log("Cache hit for all users");
      return JSON.parse(cachedUsers);
    }
    const users = await userRepository.getAllUsers();
    await redis.set(cacheKey, JSON.stringify(users), "EX", 60);
    return users;
  },
  deleteUserById: async (id: number) => {
    const user = await userRepository.deleteUserById(id);
    // Invalidate cache
    await redis.del(`user:${id}`);
    await redis.del(`users:all`);
    return user;
  },
  updateUserById: async (id: number, fields: any) => {
    const user = await userRepository.updateUserById(id, fields);
    // Update cache
    if (user) {
      await redis.set(`user:${id}`, JSON.stringify(user), "EX", 60);
      await redis.del(`users:all`); // refresh list cache
    }
    return user;
  },
  userLogin: async (email: string, password: string) => {
    const user = await userRepository.getUserByEmail(email);
    if (user && user.password === password) {
      return user;
    } else {
      throw new Error("Invalid email or password");
    }
  },
});

export default userService;
