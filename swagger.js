//importa a biblioteca 
//ela serve para ler os comentarios do tipo @swagger no codigo 
import swaggerJSDoc from "swagger-jsdoc"

const options = {

    definition: {

        // define a versao da especificação OPENAPI usada swagger
        // OPENAPI é o padrão usado para documentar APIs
        openapi: "3.0.0", 

        info:{
            // titulo da API que vai aparecer no swagger
            title:"API em NODEJS com express", 
            version:"1.0.0",
            // Pequena descrição 
            description:"Documentação de API com SWAGGER"
        }, 

        server: [
            {
                // url base da API
                url: "http://localhost:3000"
            }
        ]
    },

    //apis define em quais arquivos o SWAGGER deve procurar
    // os comentarios com @swagger
    apis:["./server.js", "./routes/usuarios.js"]

};


// aqui o swagger-jsdoc le as configurações do objeto "options"
// gera a documentação da API em formato JSON 
const swaggerSpec = swaggerJSDoc(options); 

// exportar a documentação pronta 
// para que ela possa ser usada em outro arquivo, como no server.js 
export default swaggerSpec;