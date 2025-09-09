import "reflect-metadata";
import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
  type: "postgres", // or mysql, sqlite
  host: "localhost",
  port: 5432,
  username: "postgres",
  password: "root",
  database: "department_db",
  synchronize: false, // ❌ disable in production, use migrations instead
  logging: true,
  entities: ["src/entities/**/*.ts"],
  migrations: ["src/migrations/**/*.ts"],
});
