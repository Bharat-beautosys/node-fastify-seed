import pool from "./pool";

export const query = async (sql: string, params?: any) =>
  pool
    .query(sql, params)
    .then((res: any) => res.rows)
    .catch((err: any) => {
      console.error("Database query error:", err);
      throw err;
    });
