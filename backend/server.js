const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./docs/swagger");

const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require('./dbconfig/dbconfig');
const errorHandler = require("./middleware/errorMiddleware");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/v1/auth", require("./routes/authRoutes"));
app.use("/api/v1/products", require("./routes/productRoutes"));

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(errorHandler);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
