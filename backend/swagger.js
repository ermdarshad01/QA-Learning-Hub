
const swaggerJsdoc = require("swagger-jsdoc");
const path = require("path");

const options = {
  definition: {
    openapi: "3.0.3",

    info: {
      title: "QA Learning Hub API",
      version: "1.0.0",
      description:
        "Interactive API documentation for the QA Learning Hub application."
    },

    servers: [
      {
        url: process.env.RENDER_EXTERNAL_URL || "http://localhost:5000",
        description: "API server"
      }
    ],

    tags: [
      {
        name: "Health",
        description: "Backend health check APIs"
      },
      {
        name: "Government Jobs",
        description: "Government recruitment notifications"
      }
    ]
  },

  apis: [path.join(__dirname, "server.js")]
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
