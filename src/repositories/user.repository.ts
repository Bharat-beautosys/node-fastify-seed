type CreateUserParams = {
  name: string;
  email: string;
  password: string;
  role?: string;
};

const userRepository = (query: any) => ({
  createUser: async ({
    name,
    email,
    password,
    role = "user",
  }: CreateUserParams) => {
    const rows = await query(
      "INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, email, password, role]
    );
    return rows[0];
  },
  getUserByEmail: async (email: string) => {
    const rows = await query("SELECT * FROM users WHERE email = $1", [email]);
    return rows[0] || null;
  },
  getUserById: async (id: number) => {
    const rows = await query("SELECT * FROM users WHERE id = $1", [id]);
    return rows[0] || null;
  },
  getAllUsers: async () => {
    const rows = await query("SELECT * FROM users");
    return rows;
  },
  deleteUserById: async (id: number) => {
    const rows = await query("DELETE FROM users WHERE id = $1 RETURNING *", [
      id,
    ]);
    return rows[0] || null;
  },
  updateUserById: async (
    id: number,
    fields: Partial<{
      name: string;
      email: string;
      password: string;
      role: string;
    }>
  ) => {
    const setClause = Object.keys(fields)
      .map((key, index) => `${key} = $${index + 2}`)
      .join(", ");
    const values = [id, ...Object.values(fields)];
    const rows = await query(
      `UPDATE users SET ${setClause} WHERE id = $1 RETURNING *`,
      values
    );
    return rows[0] || null;
  },
});

export default userRepository;
