// Database Seeder
const db = require('./db');
const usersSeed = require('./seeds/users');
const productsSeed = require('./seeds/products');
const categoriesSeed = require('./seeds/categories');

const seeders = [
  categoriesSeed,
  usersSeed,
  productsSeed,
];

const runSeeders = () => {
  console.log('🌱 Starting database seeding...\n');

  for (const seeder of seeders) {
    const { collection, data } = seeder;

    // Clear existing data
    db[collection] = [];

    // Insert seed data
    data.forEach(item => {
      db[collection].push({
        ...item,
        createdAt: new Date().toISOString(),
      });
    });

    console.log(`✅ Seeded ${data.length} ${collection}`);
  }

  console.log('\n🎉 Database seeding completed!\n');
  
  // Show summary
  console.log('Summary:');
  Object.keys(db).forEach(collection => {
    console.log(`  - ${collection}: ${db[collection].length} records`);
  });

  return db;
};

const clearDatabase = () => {
  console.log('🗑️  Clearing database...');
  Object.keys(db).forEach(collection => {
    db[collection] = [];
  });
  console.log('✅ Database cleared');
};

// Run if called directly
if (require.main === module) {
  runSeeders();
}

module.exports = { runSeeders, clearDatabase, db };
