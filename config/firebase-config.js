import admin from "firebase-admin";
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const serviceAccount = require("./emc-batch-21-demo-firebase-adminsdk-fbsvc-14d6d59f9c.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

export default admin;
