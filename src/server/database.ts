import "server-only";
import { MongoClient, type Db } from "mongodb";

const uri = process.env.MONGODB_URI;
export const hasDatabase = Boolean(uri);

/** Kept on globalThis so a reload in development reuses the connection. */
const shared = globalThis as { mongo?: Promise<Db> };

async function connect() {
  const client = await new MongoClient(uri!, { serverSelectionTimeoutMS: 5000, maxPoolSize: 10 }).connect();
  const db = client.db("islam_nursery");
  await Promise.all([
    db.collection("orders").createIndexes([
      { key: { requestId: 1 }, unique: true },
      { key: { number: 1 }, unique: true },
      { key: { status: 1, at: -1 } },
      { key: { at: -1 } },
    ]),
    db.collection("attempts").createIndex({ expires: 1 }, { expireAfterSeconds: 0 }),
  ]);
  return db;
}

export function database(): Promise<Db> {
  shared.mongo ??= connect().catch((error) => {
    shared.mongo = undefined; // try again on the next request
    throw error;
  });
  return shared.mongo;
}
