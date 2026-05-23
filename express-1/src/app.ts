
// const express = require('express')
import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { CLIENT_RENEG_LIMIT } from "node:tls";


import { config } from "./config";
import { pool } from "./db/index.db";
import { userRoute } from "./modules/user/user.route";
import { profileRouter } from "./modules/profile/profile.route";
import { authRouter } from "./modules/auth/auth.route";
import logger from "./middleware/logger";
// import { initDB, pool } from "./db/index.db";
import CookieParser from "cookie-parser";
const app: Application = express();


app.use(logger);
app.use(CookieParser());
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.use('/api/user', userRoute);

app.use('/api/profile',profileRouter);

app.use('/api/auth', authRouter );




export default app;
