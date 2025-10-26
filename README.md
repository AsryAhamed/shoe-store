# 👟 StepUp Shoes - E-Commerce Platform

A modern, full-stack e-commerce platform for premium footwear built with React, Tailwind CSS, and Supabase.

## ✨ Features

### 🛍️ Customer Features
- Browse products by category (Men, Women, Kids) and brand
- Advanced filtering (price, size, brand, category)
- Product search with live results
- Detailed product pages with image galleries
- Size selection and availability checking
- Shopping cart with quantity management
- Secure checkout process
- Order history and tracking
- Wishlist functionality
- User authentication (signup/login)
- Dark mode support
- Responsive design for all devices

### ⚙️ Admin Features
- Comprehensive admin dashboard
- Product management (CRUD operations)
- Order management and status updates
- Sales analytics with interactive charts
- Stock management
- Real-time statistics

## 🚀 Tech Stack

- **Frontend:** React 18, Vite
- **Styling:** Tailwind CSS 3.4
- **Routing:** React Router v6
- **Backend:** Supabase (PostgreSQL, Auth, Storage)
- **Charts:** Recharts
- **Icons:** Lucide React
- **Animations:** Framer Motion

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm
- Supabase account

### Setup Steps

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/stepup-shoes.git
cd stepup-shoes
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up Supabase**
- Create a new project at [supabase.com](https://supabase.com)
- Run the SQL schema from `docs/database-schema.sql` in your Supabase SQL editor
- Copy your project URL and anon key

4. **Configure environment variables**
Create a `.env` file in the root directory:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

5. **Run development server**
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🗄️ Database Schema

The application uses the following main tables:
- `profiles` - User information
- `brands` - Shoe brands
- `categories` - Product categories
- `products` - Product catalog
- `cart` - Shopping cart items
- `orders` - Order records
- `order_items` - Order line items
- `wishlist` - User wishlists
- `reviews` - Product reviews

See `docs/database-schema.sql` for the complete schema.

## 🎨 UI/UX Highlights

- **Modern Design:** Clean, contemporary interface with gradient accents
- **Smooth Animations:** Thoughtful transitions and hover effects
- **Dark Mode:** Full dark mode support with smooth transitions
- **Responsive:** Optimized for desktop, tablet, and mobile
- **Accessibility:** Semantic HTML and keyboard navigation
- **Performance:** Optimized images and lazy loading

## 🔐 Authentication

The app uses Supabase Auth for secure authentication:
- Email/password signup and login
- Email verification
- Password reset functionality
- Protected routes for authenticated users
- Role-based access control (admin/user)

## 🛒 Key Functionalities

### Shopping Flow
1. Browse products → Filter/Search
2. View product details → Select size
3. Add to cart → Review cart
4. Proceed to checkout → Enter shipping info
5. Complete payment → Order confirmation

### Admin Flow
1. Login with admin credentials
2. Access admin dashboard
3. Manage products (add/edit/delete)
4. Update order statuses
5. View analytics and reports

## 📱 Pages

- `/` - Home page with featured products
- `/products` - Product listing with filters
- `/product/:id` - Product details
- `/cart` - Shopping cart
- `/checkout` - Checkout process
- `/orders` - Order history
- `/wishlist` - Saved items
- `/admin` - Admin dashboard (protected)
- `/auth` - Login/signup

## 🚀 Deployment

### Deploy to Vercel

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
vercel
```

3. **Add environment variables in Vercel dashboard**
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### Alternative: Deploy to Netlify

1. **Build the project**
```bash
npm run build
```

2. **Deploy the `dist` folder to Netlify**

3. **Add environment variables in Netlify settings**

## 🧪 Testing Admin Features

To access admin features:
1. Create a user account
2. In Supabase, update the user's metadata:
```sql
UPDATE auth.users 
SET raw_user_meta_data = '{"role": "admin"}'
WHERE email = 'your-admin-email@example.com';
```
3. Login and access `/admin`

## 📊 Performance Optimization

- Image optimization with lazy loading
- Code splitting with React Router
- Efficient state management
- Optimized bundle size
- Caching strategies

## 🔧 Configuration

### Tailwind Config
Custom colors, animations, and utilities defined in `tailwind.config.js`

### Vite Config
Build optimizations and dev server settings in `vite.config.js`

## 📝 License

MIT License - feel free to use this project for learning or commercial purposes.

## 👨‍💻 Author

Built with ❤️ by [Your Name]

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, email support@stepupshoes.com or open an issue on GitHub.

## 🙏 Acknowledgments

- Images from [Unsplash](https://unsplash.com)
- Icons from [Lucide](https://lucide.dev)
- Design inspiration from modern e-commerce platforms

---

**Happy Shopping! 👟✨**