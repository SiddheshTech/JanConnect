require("dotenv").config();
const app = require("./app");
const { sequelize } = require("./config/database");
const logger = require("./config/logger");

const PORT = process.env.PORT || 5000;

async function bootstrap() {
  try {
    await sequelize.authenticate();
    logger.info("Database connection established");

    await sequelize.sync();
    logger.info("Database models synchronized");

    app.listen(PORT, () => {
      logger.info(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    logger.error("Failed to bootstrap server", { message: error.message });
    process.exit(1);
  }
}

bootstrap();
