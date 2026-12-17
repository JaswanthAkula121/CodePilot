import "dotenv/config";
import app from "./app";

const port = Number(process.env.PORT || 5000);
const secret = process.env.JWT_SECRET;

if (!process.env.DATABASE_URL || !secret || secret.length < 32 || secret.startsWith("REPLACE_")) {
  throw new Error("Set DATABASE_URL and a random JWT_SECRET of at least 32 characters.");
}

app.listen(port, () => console.log("CodePilot API listening on port " + port));
