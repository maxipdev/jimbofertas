import cors from "cors";

const ACCEPTED_ORIGINS = [
  "http://localhost:5173",
  "http://localhost:4173",
  "http://localhost:1234",
  "https://jimbofertas.vercel.app",
  "https://estacionsur.vercel.app",
];

export const corsMiddleware = ({ acceptedOrigins = ACCEPTED_ORIGINS } = {}) =>
  cors({
    origin: (origin, callback) => {
      if (acceptedOrigins.includes(origin)) {
        return callback(null, true);
      }

      if (!origin) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  });
