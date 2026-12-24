import app from './app.js';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt'
dotenv.config();

const PORT = Number(process.env.PORT) || 8080;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend Tchatche disponible sur http://localhost:8080`);
});
