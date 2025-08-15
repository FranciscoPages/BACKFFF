import app from './app.js';
import { connectMongo } from './setup/mongo.js';

const PORT = process.env.PORT || 8080;

await connectMongo();

app.listen(PORT, () => {
  console.log(`✅ Server listening on http://localhost:${PORT}`);
});
