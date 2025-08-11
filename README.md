# Patient Management System

A full-stack web application for managing patient records with a React.js frontend and Node.js/Express backend connected to MongoDB Atlas.

## 🚀 Features

- **Add Patient**: Form to add new patient records with name, age, gender, and disease
- **List Patients**: View all patient records in a clean, organized table
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: Instant feedback when adding or deleting patients
- **Secure Storage**: Patient data stored securely in MongoDB Atlas
- **Clean UI**: Minimal but professional design with smooth interactions

## 🛠️ Tech Stack

### Frontend
- **React.js** (with Vite)
- **React Router** for navigation
- **Axios** for API calls
- **CSS3** for styling

### Backend
- **Node.js** with Express.js
- **MongoDB Atlas** with Mongoose ODM
- **CORS** enabled for cross-origin requests
- **Environment variables** for configuration

## 📁 Project Structure

```
patient-management-system/
├── frontend/                 # React.js frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # Entry point
│   ├── package.json
│   └── vite.config.js
├── backend/                 # Node.js backend
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── server.js           # Express server
│   ├── package.json
│   └── .env               # Environment variables
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account

### 1. Clone the Repository

```bash
git clone <repository-url>
cd patient-management-system
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file and add your MongoDB connection string
cp .env.example .env
# Edit .env file with your MongoDB Atlas URI:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/patient-management?retryWrites=true&w=majority
# PORT=5000

# Start the backend server
npm run dev
```

The backend server will start on `http://localhost:5000`

### 3. Frontend Setup

```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will start on `http://localhost:5173`

### 4. MongoDB Atlas Setup

1. Create a MongoDB Atlas account at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Create a database user with read/write permissions
4. Get your connection string and add it to the backend `.env` file
5. Whitelist your IP address in the Network Access settings

## 📡 API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/patients` | Get all patients |
| POST | `/patients` | Add a new patient |
| GET | `/patients/:id` | Get a single patient |
| DELETE | `/patients/:id` | Delete a patient |
| GET | `/health` | Health check |

### Request/Response Examples

#### Add Patient (POST /patients)
```json
// Request body
{
  "name": "John Doe",
  "age": 30,
  "gender": "Male",
  "disease": "Hypertension"
}

// Response
{
  "success": true,
  "message": "Patient added successfully",
  "data": {
    "_id": "...",
    "name": "John Doe",
    "age": 30,
    "gender": "Male",
    "disease": "Hypertension",
    "createdAt": "2025-01-27T...",
    "updatedAt": "2025-01-27T..."
  }
}
```

#### Get All Patients (GET /patients)
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "...",
      "name": "John Doe",
      "age": 30,
      "gender": "Male",
      "disease": "Hypertension",
      "createdAt": "2025-01-27T...",
      "updatedAt": "2025-01-27T..."
    }
  ]
}
```

## 🚀 Deployment

### Backend Deployment (Heroku)

1. **Install Heroku CLI**
   ```bash
   # Install Heroku CLI from https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Prepare for deployment**
   ```bash
   cd backend
   
   # Create Procfile
   echo "web: node server.js" > Procfile
   
   # Initialize git (if not already done)
   git init
   git add .
   git commit -m "Initial commit"
   ```

3. **Deploy to Heroku**
   ```bash
   # Login to Heroku
   heroku login
   
   # Create Heroku app
   heroku create your-app-name-backend
   
   # Set environment variables
   heroku config:set MONGO_URI="your-mongodb-atlas-connection-string"
   heroku config:set NODE_ENV=production
   
   # Deploy
   git push heroku main
   ```

4. **Update CORS settings**
   - Add your frontend domain to the CORS origins in `server.js`

### Frontend Deployment (Vercel)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Prepare for deployment**
   ```bash
   cd frontend
   
   # Update API base URL in your components to use your Heroku backend URL
   # Create vercel.json for SPA routing
   ```

3. **Deploy to Vercel**
   ```bash
   # Login to Vercel
   vercel login
   
   # Deploy
   vercel --prod
   ```

4. **Environment Variables**
   - Set `VITE_API_URL` to your Heroku backend URL in Vercel dashboard

### Alternative: Deploy Both on Railway

Railway provides an easier deployment option for full-stack applications:

1. Connect your GitHub repository to Railway
2. Deploy backend and frontend as separate services
3. Set environment variables in Railway dashboard
4. Railway will automatically handle the deployment

## 🔧 Environment Variables

### Backend (.env)
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/patient-management?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

### Frontend (for production)
```env
VITE_API_URL=https://your-backend-url.herokuapp.com/api
```

## 🧪 Testing the Application

1. **Start both servers** (backend on :5000, frontend on :5173)
2. **Add a patient**:
   - Navigate to "Add Patient"
   - Fill in the form with valid data
   - Submit and verify success message
3. **View patients**:
   - Navigate to "List Patients"
   - Verify the patient appears in the table
   - Test the delete functionality

## 🐛 Troubleshooting

### Common Issues

1. **CORS Error**
   - Ensure backend CORS is configured with frontend URL
   - Check that both servers are running

2. **MongoDB Connection Error**
   - Verify MongoDB Atlas connection string
   - Check IP whitelist in MongoDB Atlas
   - Ensure database user has proper permissions

3. **API Not Found (404)**
   - Verify backend server is running on correct port
   - Check API endpoint URLs in frontend

4. **Build Errors**
   - Clear node_modules and reinstall dependencies
   - Check Node.js version compatibility

### Development Tips

- Use browser developer tools to debug API calls
- Check backend console for error messages
- Verify environment variables are loaded correctly
- Test API endpoints directly using Postman or curl

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

If you encounter any issues or have questions, please create an issue in the repository or contact the development team.

---

**Happy coding! 🚀**