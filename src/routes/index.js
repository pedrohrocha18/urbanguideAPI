import { Router } from "express";
import cities from "./cities.js";

const router = Router();

router.get("/", (req, res) => {
  res.send("Welcome to the Urban Guide API.");
});

router.use("/cities", cities);

export default router;
