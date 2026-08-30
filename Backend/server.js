const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');

const PORT = process.env.PORT || 5000;
const dotenv = require("dotenv");
dotenv.config();
const app = require("./src/app");

const dbConnect = require("./src/config/db");
dbConnect();

app.listen(PORT, (req, res) => {
    console.log("App is listening on port 5000.")
})