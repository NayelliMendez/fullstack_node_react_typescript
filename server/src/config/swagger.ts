import swaggerJSDoc from "swagger-jsdoc";
import { SwaggerUiOptions } from "swagger-ui-express";

const options: swaggerJSDoc.Options = {
    swaggerDefinition: {
        openapi: '3.0.2',
        tags: [
            {
                name: 'Productos',
                description: 'API operations related to products'
            }
        ],
        info: {
            title: 'REST API node.js/ Express /TypeScript',
            version: '1.0.0',
            description: "API Docs for Products"
        }
    },
    apis: ['./src/router.ts']
}



const swaggerUiOptions: SwaggerUiOptions = {
    customCss: `
    .topbar-wrapper .link {
    content: url('https://res.cloudinary.com/upwork-cloud/image/upload/c_scale,w_1000/v1709232594/catalog/1652035369814224896/pyqnu09kdroy0rqdey4c.webp');
    height: 120px;
    width: auto;
    }
    .swagger-ui .topbar {
       background-color: green-500;
    }
    `,
    customSiteTitle: 'Documentación REST API Express / TypeScript'

}
export {
    swaggerUiOptions
}

const swaggerSpec = swaggerJSDoc(options)
export default swaggerSpec