require("dotenv").config();
const express = require("express");
const sequelize = require("./config/database");
const userRoutes = require("./routes/userRoutes");

const app = express();
app.use(express.json());

app.use("/api/usuarios", userRoutes);

sequelize.sync().then(() => {
  console.log("Banco sincronizado!");
  app.listen(3000, () => console.log("Servidor rodando na porta 3000 🚀"));
}).catch(err => {
  console.error("Erro ao conectar no banco:", err);
});
