import { app } from "./app.js";
import { conectar } from "./config/database.js";

async function iniciarServidor() {
  await conectar();

  app.listen(3333, () =>
    console.log("O servidor está rodando na porta http://localhost:3333")
  );
}

iniciarServidor().catch(console.error);