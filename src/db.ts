import { createPool } from "mysql2"; // do not use 'mysql2/promises'!
import { Kysely, MysqlDialect } from "kysely";
import { DB } from "./db.type";

const dialect = new MysqlDialect({
  pool: createPool({
    database: "vnyspire",
    host: "localhost",
    user: "root",
    password: "",
    port: 3306,
  }),
});

export const db = new Kysely<DB>({
  dialect,
});
