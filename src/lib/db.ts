import mongoose from 'mongoose';

/**
 * Serverless functions freeze and thaw. Without caching the connection on the
 * global object, every cold invocation opens a new pool and Atlas runs out of
 * connections under modest load. This is the standard Next.js pattern.
 */

const URI = process.env.MONGODB_URI;

declare global {
  // eslint-disable-next-line no-var
  var _mongoose: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } | undefined;
}

/** False on a machine with no database, for example a design preview. */
export function dbConfigured(): boolean {
  return !!process.env.MONGODB_URI;
}

const cached = global._mongoose ?? { conn: null, promise: null };
global._mongoose = cached;

export async function connectDB() {
  if (cached.conn) return cached.conn;
  if (!URI) throw new Error('MONGODB_URI is not set. Copy .env.example to .env.local.');

  if (!cached.promise) {
    cached.promise = mongoose.connect(URI, {
      dbName: process.env.MONGODB_DB || 'prodlab',
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
      /**
       * Mongoose otherwise builds every declared index in the background the
       * first time a model is used. On a live collection that is a way to take
       * the app down, and it races with any explicit syncIndexes() call: the
       * sync drops indexes not in the schema before recreating them, so a query
       * arriving in that window fails with IndexNotFound.
       *
       * Indexes are therefore built once, deliberately, by `npm run indexes`.
       * Run it after any schema change, before the deploy that needs it.
       */
      autoIndex: false,
      // Reads are far more common than writes and a few seconds of staleness
      // on content is fine. Progress writes use the primary by default.
      readPreference: 'primaryPreferred'
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

/** The raw driver client, which the Auth.js adapter needs. */
import { MongoClient } from 'mongodb';

declare global {
  // eslint-disable-next-line no-var
  var _mongoClient: Promise<MongoClient> | undefined;
}

/**
 * Lazy, so importing this module on a machine without MONGODB_URI does not
 * throw. The adapter calls it only when it actually needs the database.
 */
export function getMongoClient(): Promise<MongoClient> {
  if (!URI) return Promise.reject(new Error('MONGODB_URI is not set.'));
  return global._mongoClient ?? (global._mongoClient = new MongoClient(URI).connect());
}
