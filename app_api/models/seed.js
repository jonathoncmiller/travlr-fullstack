const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const host = process.env.DB_HOST || '127.0.0.1';
const dbURI = `mongodb://${host}/travlr`;

require('./travlr');
const Trip = mongoose.model('trips');

const seedFile = path.join(__dirname, '../../data/trips.json');
const trips = JSON.parse(fs.readFileSync(seedFile, 'utf8'));

async function seedDB() {
  try {
    await mongoose.connect(dbURI, {});
    console.log(`Mongoose connected to ${dbURI}`);

    await Trip.deleteMany({});
    console.log('Existing trips removed');

    await Trip.insertMany(trips);
    console.log(`${trips.length} trips added`);

    await mongoose.connection.close();
    console.log('Mongoose disconnected');
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seedDB();