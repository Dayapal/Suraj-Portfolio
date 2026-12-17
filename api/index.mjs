import { createApp } from '../server/src/app.js';
import { connectDatabase } from '../server/src/config/db.js';

const app = createApp();

export default async function handler(req, res) {
  await connectDatabase();
  return app(req, res);
}
