import dados from "../data/mock.js";

class CitiesController {
  // get all cities
  async getAllCities(req, res) {
    const citiesName = dados.cidades.map((city) => city.nome);
    res.json(citiesName);
  }

  // get city by name
  async getCityByName(req, res) {
    const cityName = req.params.cityName;
    const city = dados.cidades.find((c) => normalize(c.nome) === normalize(cityName));

    if (city) {
      res.json(city);
    } else {
      res.status(404).json({ message: "City not found" });
    }
  }
}

function normalize(str) {
  return str
    .toLowerCase()
    .normalize("NFD") // separa acentos
    .replace(/[\u0300-\u036f]/g, "") // remove acentos
    .replace(/\s+/g, ""); // remove espaços
}

export default new CitiesController();
