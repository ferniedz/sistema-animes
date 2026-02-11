const dotenv = require("dotenv");
const connectDB = require("./config/db.js");
const app = require("./app.js");

dotenv.config();

const PORT = process.env.PORT || 4200;

async function bootstrap() {
    await connectDB();

    app.listen(PORT, () => {
        console.log("Servidor online.")
    });
}

bootstrap().catch((err) => {
    console.log("Erro ao iniciar o servidor.");
    process.exit(1);
})