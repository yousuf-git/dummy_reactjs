# ProductHub - React.js Application

A production-ready React.js 18 application for product and user management with comprehensive API integration.

## 🚀 Features

### User Management
- **Authentication**: Secure JWT-based login and registration
- **User Profiles**: Complete profile management with bio, contact info
- **Role-based Access**: Admin and regular user roles with appropriate permissions

### Product Management
- **CRUD Operations**: Create, read, update, and delete products
- **Advanced Filtering**: Search by name, category, price range
- **Sorting & Pagination**: Efficient data browsing
- **Category Management**: Organized product categorization
- **Inventory Tracking**: Stock management and low-stock alerts

### Admin Panel
- **User Management**: View and manage all users
- **Product Oversight**: Monitor all products across the platform
- **System Settings**: Configure application settings
- **Analytics Dashboard**: Overview of key metrics

### Additional Features
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Real-time Notifications**: Toast notifications for user feedback
- **Loading States**: Proper loading indicators throughout the app
- **Error Handling**: Comprehensive error management
- **Form Validation**: Client-side validation with Yup schemas

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **State Management**: React Query (@tanstack/react-query), Context API
- **Forms**: React Hook Form with Yup validation
- **HTTP Client**: Axios with interceptors
- **Notifications**: React Hot Toast
- **Build Tool**: Vite
- **Package Manager**: npm

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── forms/          # Form components with validation
│   ├── layout/         # Layout and navigation components
│   └── ui/             # Basic UI components (Button, Input, etc.)
├── context/            # React context providers
├── hooks/              # Custom React hooks
├── pages/              # Page components
│   ├── auth/           # Authentication pages
│   ├── products/       # Product-related pages
│   ├── user/           # User profile pages
│   └── admin/          # Admin panel pages
├── services/           # API service layer
├── utils/              # Utility functions
└── App.jsx            # Main application component
```

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dummy_react_project
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```
Edit `.env` and configure your API base URL:
```
VITE_API_BASE_URL=http://localhost:3000
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔐 API Endpoints

The application integrates with the following API endpoints:

### Authentication & User Management
- `POST /api/v1/users/register` - Register new user
- `POST /api/v1/users/login` - User login
- `GET /api/v1/users/profile` - Get current user profile
- `PUT /api/v1/users/profile` - Update user profile
- `GET /api/v1/users` - Get all users (Admin only)

### Product Management
- `GET /api/v1/products` - Get products with filtering/pagination
- `GET /api/v1/products/:id` - Get single product
- `POST /api/v1/products` - Create new product
- `PUT /api/v1/products/:id` - Update product
- `DELETE /api/v1/products/:id` - Delete product
- `GET /api/v1/products/categories/list` - Get product categories

### System
- `GET /health` - API health check

## 🎨 Styling

The application uses Tailwind CSS for styling with custom component classes defined in `src/index.css`. Key design principles:

- **Mobile-first**: Responsive design that works on all devices
- **Consistent spacing**: Using Tailwind's spacing scale
- **Color scheme**: Blue primary with gray neutrals
- **Typography**: System font stack for optimal readability

## 🧪 Testing

The application includes comprehensive error handling and loading states. For production deployment, consider adding:

- Unit tests with Jest and React Testing Library
- Integration tests for API endpoints
- E2E tests with Cypress or Playwright

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Environment Variables

Configure these environment variables for production:

- `VITE_API_BASE_URL` - Your API server URL
- `VITE_APP_NAME` - Application name
- `VITE_APP_VERSION` - Application version

## 📱 Features Walkthrough

### For Regular Users
1. **Registration/Login**: Create account or sign in
2. **Browse Products**: Search and filter products
3. **Manage Products**: Add, edit, delete your own products
4. **Profile Management**: Update personal information

### For Administrators
1. **User Management**: View and manage all users
2. **Product Oversight**: Monitor all products
3. **System Administration**: Configure application settings
4. **Analytics**: View system metrics and activity

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please open an issue in the repository or contact the development team.
