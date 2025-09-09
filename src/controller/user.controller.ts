const userController = (userService: any) => ({
  createUser: async (req: any, reply: any) => {
    const { name, email, password, role } = req.body;
    const newUser = await userService.createUser({
      name,
      email,
      password,
      role,
    });
    if (!newUser) {
      return reply.status(400).send({ error: "User creation failed" });
    }
    reply.status(201).send(newUser);
  },
  getUserByEmail: async (req: any, reply: any) => {
    const { email } = req.params;
    const user = await userService.getUserByEmail(email);
    if (!user) {
      return reply.status(404).send({ error: "User not found" });
    }
    reply.send(user);
  },
  getUserById: async (req: any, reply: any) => {
    const { id } = req.params;
    const user = await userService.getUserById(Number(id));
    if (!user) {
      return reply.status(404).send({ error: "User not found" });
    }
    reply.send(user);
  },
  getAllUsers: async (req: any, reply: any) => {
    const users = await userService.getAllUsers();
    reply.send(users);
  },
  deleteUserById: async (req: any, reply: any) => {
    const { id } = req.params;
    const user = await userService.deleteUserById(Number(id));
    if (!user) {
      return reply
        .status(404)
        .send({ error: "User not found or already deleted" });
    }
    reply.send({ message: "User deleted successfully", user });
  },
  updateUserById: async (req: any, reply: any) => {
    const { id } = req.params;
    const fields = req.body;
    const user = await userService.updateUserById(Number(id), fields);
    if (!user) {
      return reply
        .status(404)
        .send({ error: "User not found or update failed" });
    }
    reply.send(user);
  },
  userLogin: async (req: any, reply: any) => {
    const { email, password } = req.body;
    try {
      const user = await userService.userLogin(email, password);
      reply.send({ message: "Login successful", user });
    } catch (error) {
      reply.status(401).send({ error: (error as Error).message });
    }
  },
});

export default userController;
