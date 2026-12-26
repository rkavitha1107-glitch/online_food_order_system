import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 6900;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage (replace with database in production)
let customers = [];
let orders = [];
let cakes = [
  {
    id: 1,
    name: 'Chocolate Dream Cake',
    description: 'Rich chocolate cake with creamy ganache',
    price: 850,
    category: 'Chocolate',
    stockQuantity: 10,
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop'
  },
  {
    id: 2,
    name: 'Strawberry Bliss Cake',
    description: 'Fresh strawberries and whipped cream delight',
    price: 750,
    category: 'Fruit',
    stockQuantity: 8,
    imageUrl: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=400&fit=crop'
  },
  {
    id: 3,
    name: 'Vanilla Dream Cake',
    description: 'Classic vanilla cake with buttercream frosting',
    price: 650,
    category: 'Vanilla',
    stockQuantity: 12,
    imageUrl: 'https://images.unsplash.com/photo-1562440499-64c9a111f713?w=400&h=400&fit=crop'
  }
];

// Customer registration endpoint
app.post('/api/customers/register', async (req, res) => {
  try {
    const { firstName, lastName, email, password, phone, address } = req.body;

    // Validation
    if (!firstName || !lastName || !email || !password || !phone) {
      return res.status(400).json({ 
        message: 'First name, last name, email, password, and phone are required' 
      });
    }

    // Check if email already exists
    const existingCustomer = customers.find(customer => customer.email === email);
    if (existingCustomer) {
      return res.status(400).json({ 
        message: 'Email already registered' 
      });
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new customer
    const newCustomer = {
      id: Date.now().toString(),
      firstName,
      lastName,
      email,
      password: hashedPassword,
      phone,
      address: address || null,
      createdAt: new Date().toISOString()
    };

    // Add to storage
    customers.push(newCustomer);

    // Create JWT token
    const token = jwt.sign(
      { userId: newCustomer.id, email: newCustomer.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    // Return success response (without password)
    const { password: _, ...customerWithoutPassword } = newCustomer;
    res.status(201).json({
      message: 'Customer registered successfully',
      customer: customerWithoutPassword,
      token
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ 
      message: 'Internal server error' 
    });
  }
});

// Customer login endpoint
app.post('/api/customers/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ 
        message: 'Email and password are required' 
      });
    }

    // Find customer
    const customer = customers.find(c => c.email === email);
    if (!customer) {
      return res.status(401).json({ 
        message: 'Invalid email or password' 
      });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, customer.password);
    if (!isValidPassword) {
      return res.status(401).json({ 
        message: 'Invalid email or password' 
      });
    }

    // Create JWT token
    const token = jwt.sign(
      { userId: customer.id, email: customer.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    // Return success response (without password)
    const { password: _, ...customerWithoutPassword } = customer;
    res.json({
      message: 'Login successful',
      customer: customerWithoutPassword,
      token
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      message: 'Internal server error' 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    message: 'Server is running', 
    timestamp: new Date().toISOString() 
  });
});

// Orders API endpoints
app.get('/api/orders', (req, res) => {
  try {
    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

app.get('/api/orders/customer/:email', (req, res) => {
  try {
    const { email } = req.params;
    const customerOrders = orders.filter(order => order.customerEmail === email);
    res.json(customerOrders);
  } catch (error) {
    console.error('Error fetching customer orders:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

app.post('/api/orders', (req, res) => {
  try {
    const { cakeName, price, quantity, imageUrl, customerEmail } = req.body;
    
    // Validation
    if (!cakeName || !price || !quantity || !customerEmail) {
      return res.status(400).json({ 
        message: 'Cake name, price, quantity, and customer email are required' 
      });
    }

    // Create new order
    const newOrder = {
      orderId: Date.now().toString(),
      cakeName,
      price: Number(price),
      quantity: Number(quantity),
      imageUrl: imageUrl || '',
      customerEmail,
      createdAt: new Date().toISOString(),
      status: 'pending'
    };

    // Add to storage
    orders.push(newOrder);

    res.status(201).json(newOrder);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

app.delete('/api/orders/:orderId', (req, res) => {
  try {
    const { orderId } = req.params;
    const orderIndex = orders.findIndex(order => order.orderId === orderId);
    
    if (orderIndex === -1) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Remove order from storage
    orders.splice(orderIndex, 1);
    
    res.json({ message: 'Order deleted successfully' });
  } catch (error) {
    console.error('Error deleting order:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Cakes API endpoints
app.get('/api/cakes', (req, res) => {
  try {
    res.json(cakes);
  } catch (error) {
    console.error('Error fetching cakes:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

app.post('/api/cakes', (req, res) => {
  try {
    const { name, description, price, category, stockQuantity, imageUrl } = req.body;

    // Validation
    if (!name || name.toString().trim() === '') {
      return res.status(400).json({ message: 'Name is required' });
    }
    const priceNum = Number(price);
    if (!Number.isFinite(priceNum) || priceNum <= 0) {
      return res.status(400).json({ message: 'Price must be a positive number' });
    }
    if (!category || category.toString().trim() === '') {
      return res.status(400).json({ message: 'Category is required' });
    }

    // Create new cake
    const newCake = {
      id: Date.now(),
      name,
      description: description || '',
      price: priceNum,
      category,
      stockQuantity: Number.isFinite(Number(stockQuantity)) ? Number(stockQuantity) : 0,
      imageUrl: imageUrl || '',
      createdAt: new Date().toISOString()
    };

    // Add to storage
    cakes.push(newCake);

    res.status(201).json(newCake);
  } catch (error) {
    console.error('Error creating cake:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

app.put('/api/cakes/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, category, stockQuantity, imageUrl } = req.body;
    
    const cakeIndex = cakes.findIndex(cake => cake.id === Number(id));
    
    if (cakeIndex === -1) {
      return res.status(404).json({ message: 'Cake not found' });
    }

    // Update cake
    cakes[cakeIndex] = {
      ...cakes[cakeIndex],
      name: name ?? cakes[cakeIndex].name,
      description: description ?? cakes[cakeIndex].description,
      price: Number.isFinite(Number(price)) ? Number(price) : cakes[cakeIndex].price,
      category: category || cakes[cakeIndex].category,
      stockQuantity: Number.isFinite(Number(stockQuantity)) ? Number(stockQuantity) : cakes[cakeIndex].stockQuantity,
      imageUrl: imageUrl ?? cakes[cakeIndex].imageUrl,
      updatedAt: new Date().toISOString()
    };

    res.json(cakes[cakeIndex]);
  } catch (error) {
    console.error('Error updating cake:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get cake by ID (used by product detail page)
app.get('/api/cakes/:id', (req, res) => {
  try {
    const { id } = req.params;
    const cake = cakes.find(c => c.id === Number(id));
    if (!cake) {
      return res.status(404).json({ message: 'Cake not found' });
    }
    res.json(cake);
  } catch (error) {
    console.error('Error fetching cake by id:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

app.delete('/api/cakes/:id', (req, res) => {
  try {
    const { id } = req.params;
    const cakeIndex = cakes.findIndex(cake => cake.id === Number(id));
    
    if (cakeIndex === -1) {
      return res.status(404).json({ message: 'Cake not found' });
    }

    // Remove cake from storage
    cakes.splice(cakeIndex, 1);
    
    res.json({ message: 'Cake deleted successfully' });
  } catch (error) {
    console.error('Error deleting cake:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Foods API endpoints (aliases to cakes for now, to support generalized food model)
app.get('/api/foods', (req, res) => {
  try {
    res.json(cakes);
  } catch (error) {
    console.error('Error fetching foods:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

app.post('/api/foods', (req, res) => {
  try {
    const { name, description, price, category, stockQuantity, imageUrl } = req.body;

    if (!name || name.toString().trim() === '') {
      return res.status(400).json({ message: 'Name is required' });
    }
    const priceNum = Number(price);
    if (!Number.isFinite(priceNum) || priceNum <= 0) {
      return res.status(400).json({ message: 'Price must be a positive number' });
    }
    if (!category || category.toString().trim() === '') {
      return res.status(400).json({ message: 'Category is required' });
    }

    const newFood = {
      id: Date.now(),
      name,
      description: description || '',
      price: priceNum,
      category,
      stockQuantity: Number.isFinite(Number(stockQuantity)) ? Number(stockQuantity) : 0,
      imageUrl: imageUrl || '',
      createdAt: new Date().toISOString(),
    };

    cakes.push(newFood);
    res.status(201).json(newFood);
  } catch (error) {
    console.error('Error creating food:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

app.put('/api/foods/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, category, stockQuantity, imageUrl } = req.body;

    const idx = cakes.findIndex(item => item.id === Number(id));
    if (idx === -1) {
      return res.status(404).json({ message: 'Food not found' });
    }

    cakes[idx] = {
      ...cakes[idx],
      name: name ?? cakes[idx].name,
      description: description ?? cakes[idx].description,
      price: Number.isFinite(Number(price)) ? Number(price) : cakes[idx].price,
      category: category || cakes[idx].category,
      stockQuantity: Number.isFinite(Number(stockQuantity)) ? Number(stockQuantity) : cakes[idx].stockQuantity,
      imageUrl: imageUrl ?? cakes[idx].imageUrl,
      updatedAt: new Date().toISOString(),
    };

    res.json(cakes[idx]);
  } catch (error) {
    console.error('Error updating food:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get food by ID (alias)
app.get('/api/foods/:id', (req, res) => {
  try {
    const { id } = req.params;
    const item = cakes.find(c => c.id === Number(id));
    if (!item) {
      return res.status(404).json({ message: 'Food not found' });
    }
    res.json(item);
  } catch (error) {
    console.error('Error fetching food by id:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

app.delete('/api/foods/:id', (req, res) => {
  try {
    const { id } = req.params;
    const idx = cakes.findIndex(item => item.id === Number(id));
    if (idx === -1) {
      return res.status(404).json({ message: 'Food not found' });
    }
    cakes.splice(idx, 1);
    res.json({ message: 'Food deleted successfully' });
  } catch (error) {
    console.error('Error deleting food:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});