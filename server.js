import express from "express";
import path from "path";

const app = express();
const PORT = process.env.PORT || 3000;

// Servir los archivos estáticos generados por Vite
app.use(express.static(path.resolve("./dist")));

// Redirigir todas las rutas a index.html
app.get("*", (req, res) => {
  res.sendFile(path.resolve("./dist/index.html"));
});

app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));
