import { Router } from "express";
import citiesController from "../controllers/citiesController.js";

const cities = Router();

cities.get("/", citiesController.getAllCities);
cities.get("/:cityName", citiesController.getCityByName);

export default cities;
