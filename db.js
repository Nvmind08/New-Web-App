const sql = require("mssql");

const config = {
    user: "sa",
    password: "12345",
    server: "180.178.99.53",
    database: "USER",
    port : 19001,
    options: {
        encrypt: false,               // important for local SQL Server
        trustServerCertificate: true  // bypass SSL validation
    }
};

async function connectDB() {
    try {
        await sql.connect(config);
        console.log("Connected to SQL Server");
    } catch (err) {
        console.log(err);
    }
}

module.exports = { sql, connectDB };