import express from "express";
import swaggerUI from "swagger-ui-express";
import swaggerSpec from "./swagger.js";

//usuarios routes
import usuarioRoutes from "./routes/usuarios.js"

const app = express();

const PORT = 3000;
app.use(express.json()); 

/**
 * @swagger
 * /:
 *  get:
 *      summary: Rota inicial da API
 *      tags: [inicial]
 *      responses:
 *          200:
 *              description: API funcionando 
 */
app.get("/", (req, res) => {
    res.status(200).json({
        msg: "API funcionando"
    });
});

// ❌ errado: "/usuarios , usuariosroutes"
app.use("/usuarios", usuarioRoutes);

app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec)); 

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
    console.log(`http://localhost:${PORT}/api-docs`);
});
