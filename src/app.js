
import express from 'express';
import dotenv from 'dotenv';
import helmet from 'helmet';
import cors from "cors";
import * as user from './routes/user.route'
import * as auth from './routes/auth.route'

dotenv.config();

const app = express();
const isProd = process.env.NODE_ENV === 'production'

if (isProd) {
  app.set('trust proxy', 1)
}

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'none'"], 
        scriptSrc: ["'self'"],
        imgSrc: ["'self'", 'data:', 'blob:'], 
        styleSrc: ["'self'", "'unsafe-inline'", `https://fonts.googleapis.com`],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        connectSrc: ["'self'"],
        frameAncestors: ["'self'"],
      },
    },
    hsts: {
      maxAge: 3153600,
      includeSubDomains: true,
      preload: true,
    },
    noSniff: true
  })
);

app.use(cors());
app.use(express.json());
app.use('/api/user', user)
app.use('/api/v1/auth', auth)


app.get('/', (req, res) => {
  res.send('Serveur Express en marche');
});

export default app;