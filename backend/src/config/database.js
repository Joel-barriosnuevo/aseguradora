const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://joelbarriosnuevo123:jReMM9CbUVauAuCt@joel.k4xejil.mongodb.net/segurosim?retryWrites=true&w=majority&appName=Joel', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Atlas conectado: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`❌ Error conectando a MongoDB: ${error.message}`);
    return false;
  }
};

module.exports = connectDB;
