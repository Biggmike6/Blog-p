import pg from "pg";

const db = new pg.Client({
    user: "postgres",
    host: "localhost",
    database: "blog",
    password: "mikeDeveloper6",
    port: 5432
});

db.connect();

export default db;