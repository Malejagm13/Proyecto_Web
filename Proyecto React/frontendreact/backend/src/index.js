import app from "./app.js";
import { config } from "./config/config.js";

const PORT = config.port;

app.listen(PORT, () => {
  console.log(`🚀 Servidor del banco escuchando en el puerto ${PORT}`);
});
