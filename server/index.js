import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import 'dotenv/config';
import Product from './models/Product.js';
import Subscriber from './models/Subscriber.js';
import Order from './models/Order.js';
import User from './models/User.js';


const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// 1. Проверка работы сервера
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Бэкенд Fashion Shop работает!' });
});

// 2. Получить список всех товаров
app.get('/api/products', async (req, res) => {
  try {
    const filter = req.query.tag ? { tag: req.query.tag } : {};
    const products = await Product.find(filter);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Ошибка при получении товаров' });
  }
});

// 3. Получить один товар по ID (для страницы ProductView)
app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Товар не найден' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Ошибка при поиске товара' });
  }
});

// 4. Наполнить базу стартовыми товарами
app.get('/api/seed', async (req, res) => {
  try {
    await Product.deleteMany({});
    const sampleProducts = [
      // Hoodies
      { title: 'Orange Oversize Hoodie', price: 45, category: 'hoodies', image: '/images/01.jpg', tag: 'new_arrival' },
      { title: 'Classic Black Sweatshirt', price: 52, category: 'hoodies', image: '/images/02.jpg', tag: 'regular' },
      { title: 'Cream Zip-Up Hoodie', price: 58, category: 'hoodies', image: '/images/03.jpg', tag: 'regular' },
      // Coats & Parkas
      { title: 'Lavender Denim Jacket', price: 89, category: 'coats', image: '/images/02.jpg', tag: 'new_arrival' },
      { title: 'Beige Trench Coat', price: 120, category: 'coats', image: '/images/01.jpg', tag: 'regular' },
      { title: 'Winter Urban Parka', price: 135, category: 'coats', image: '/images/03.jpg', tag: 'regular' },
      // Tees & T-Shirts
      { title: 'Basic White Cotton Tee', price: 25, category: 'tees', image: '/images/03.jpg', tag: 'new_arrival' },
      { title: 'Graphic Print T-Shirt', price: 32, category: 'tees', image: '/images/01.jpg', tag: 'regular' },
      { title: 'Striped Summer Top', price: 28, category: 'tees', image: '/images/02.jpg', tag: 'budget' },
      // Trending
      { title: 'Trending on Instagram', price: 60, category: 'trending', image: '/images/favorite 01.jpg', tag: 'young_favourite' },
      { title: 'Retro Sunglasses & Denim', price: 68, category: 'trending', image: '/images/01.jpg', tag: 'regular' },
      { title: 'Street Style Cargo Pants', price: 74, category: 'trending', image: '/images/02.jpg', tag: 'regular' },
      // Under $40 (Budget)
      { title: 'All Under $40', price: 35, category: 'budget', image: '/images/favourite 02.jpg', tag: 'young_favourite' },
      { title: 'Minimalist Canvas Tote', price: 19, category: 'budget', image: '/images/03.jpg', tag: 'regular' },
      { title: 'Everyday Ribbed Longsleeve', price: 38, category: 'budget', image: '/images/01.jpg', tag: 'regular' }
    ];
    const created = await Product.insertMany(sampleProducts);
    res.json({ message: 'База наполнилась!', count: created.length });
  } catch (err) {
    res.status(500).json({ message: 'Ошибка при заполнении базы', error: err.message });
  }
});

// 5. Сохранить email подписчика
app.post('/api/subscribe', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Введите email' });
    }
    const exists = await Subscriber.findOne({ email });
    if (exists) {
      return res.status(409).json({ message: 'Этот email уже подписан на рассылку!' });
    }
    await Subscriber.create({ email });
    res.status(201).json({ message: 'Спасибо! Вы успешно подписались на рассылку.' });
  } catch (err) {
    res.status(500).json({ message: 'Ошибка сервера при подписке' });
  }
});

// 6. Создать новый заказ из корзины
app.post('/api/orders', async (req, res) => {
  try {
    const { customerName, customerPhone, items, totalPrice } = req.body;
    if (!customerName || !customerPhone || !items || !items.length) {
      return res.status(400).json({ message: 'Заполните имя, телефон и добавьте товары' });
    }
    const order = await Order.create({ customerName, customerPhone, items, totalPrice });
    res.status(201).json({ message: 'Заказ успешно оформлен!', orderId: order._id });
  } catch (err) {
    res.status(500).json({ message: 'Ошибка при создании заказа', error: err.message });
  }
});

// 7. Посмотреть все заказы в базе (для проверки)
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Ошибка при получении заказов' });
  }
});

// 8. Добавить новый товар (из админки)
app.post('/api/products', async (req, res) => {
  try {
    const { title, price, category, tag, image } = req.body;
    if (!title || !price || !category) {
      return res.status(400).json({ message: 'Заполните название, цену и категорию' });
    }
    const product = await Product.create({
      title,
      price: Number(price),
      category,
      tag: tag || 'new_arrival',
      image: image || '/images/default.jpg'
    });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: 'Ошибка при добавлении товара', error: err.message });
  }
});

// 9. Удалить товар по ID
app.delete('/api/products/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Товар удалён' });
  } catch (err) {
    res.status(500).json({ message: 'Ошибка при удалении товара' });
  }
});

// 10. Изменить статус заказа (например, на "выполнен")
app.patch('/api/orders/:id', async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: 'Ошибка при обновлении статуса заказа' });
  }
});

// 11. Регистрация нового покупателя
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Заполните все поля' });
    }
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(409).json({ message: 'Пользователь с таким email уже зарегистрирован' });
    }
    const user = await User.create({ name, email, password });
    res.status(201).json({
      message: 'Регистрация прошла успешно!',
      user: { _id: user._id, name: user.name, email: user.email }
    });
  } catch (err) {
    res.status(500).json({ message: 'Ошибка сервера при регистрации' });
  }
});

// 12. Вход в аккаунт
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (!user) {
      return res.status(401).json({ message: 'Неверный email или пароль' });
    }
    res.json({
      message: 'С возвращением!',
      user: { _id: user._id, name: user.name, email: user.email }
    });
  } catch (err) {
    res.status(500).json({ message: 'Ошибка сервера при входе' });
  }
});
    // 13. Получить список всех подписчиков на рассылку (для админки)
app.get('/api/subscribers', async (req, res) => {
  try {
    const subscribers = await Subscriber.find().sort({ createdAt: -1 });
    res.json(subscribers);
  } catch (err) {
    res.status(500).json({ message: 'Ошибка при получении подписчиков' });
  }
});

// 14. Удалить подписчика по ID
app.delete('/api/subscribers/:id', async (req, res) => {
  try {
    await Subscriber.findByIdAndDelete(req.params.id);
    res.json({ message: 'Подписчик удалён' });
  } catch (err) {
    res.status(500).json({ message: 'Ошибка при удалении подписчика' });
  }
});

// 15. Удалить заказ по ID
app.delete('/api/orders/:id', async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: 'Заказ удалён' });
  } catch (err) {
    res.status(500).json({ message: 'Ошибка при удалении заказа' });
  }
});

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/fashion-shop';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB подключена');
    app.listen(PORT, () => console.log(`🚀 Сервер запущен на http://localhost:${PORT}`));
  })
  .catch((err) => console.error('❌ Ошибка подключения к БД:', err));
