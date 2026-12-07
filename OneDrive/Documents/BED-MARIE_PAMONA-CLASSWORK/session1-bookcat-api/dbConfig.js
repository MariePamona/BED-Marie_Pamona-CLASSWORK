const dbConfig = {
    user: 'sa',
    password: '00000000', // Replace with your actual sa password
    server: 'localhost',          // Or your computer's server name (e.g., 'LAPTOP-...')
    database: 'NPBookstore',      // The database name you created
    options: {
        encrypt: true,            // Recommended for Azure / secure connections, set to false for local if needed
        trustServerCertificate: true // Required for local development to prevent SSL certificate errors
    }
};

module.exports = dbConfig;