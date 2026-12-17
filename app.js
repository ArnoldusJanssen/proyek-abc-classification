const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const methodOverride = require('method-override');
const { sequelize, Category, Product } = require('./models');
const routes = require('./routes/web');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.use(expressLayouts);
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use('/', routes);
app.use((req, res) => res.status(404).render('404', { title: '404' }));
app.use((err, req, res, next) => { console.error(err); res.status(500).send('Server error.'); });

(async () => {
  await sequelize.authenticate();
  await sequelize.sync();
  await seedIfEmpty();
  app.listen(PORT, () => console.log(`Server jalan di http://localhost:${PORT}`));
})();

async function seedIfEmpty() {
  if (await Category.count() > 0) return;
  const elektronik = await Category.create({ name: 'Elektronik' });
  const atk = await Category.create({ name: 'Alat Tulis' });
  await Product.bulkCreate([
  { name: 'Monitor 24"',    stock: 15,  demand: 600,  unitPrice: 1500000, categoryId: elektronik.id },
  { name: 'Keyboard Mech',  stock: 10,  demand: 1200, unitPrice: 450000,  categoryId: elektronik.id },
  { name: 'Mouse Wireless', stock: 30,  demand: 2400, unitPrice: 150000,  categoryId: elektronik.id },
  { name: 'Pulpen Gel',     stock: 500, demand: 9600, unitPrice: 25000,   categoryId: atk.id },
  { name: 'Stapler',        stock: 120, demand: 800,  unitPrice: 35000,   categoryId: atk.id },
  { name: 'Buku Tulis A5',  stock: 80,  demand: 5000, unitPrice: 8000,    categoryId: atk.id }
]);
  console.log('Seed selesai: 4 produk contoh.');
}