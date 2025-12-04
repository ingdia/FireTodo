# Firebase CRUD Task App

A modern, secure task management application built with Next.js, TypeScript, and Firebase. This app provides full CRUD (Create, Read, Update, Delete) functionality for tasks with Firebase Authentication and Firestore database integration.

##  Description

This is a protected CRUD application that combines Firebase Authentication and Firestore to create a secure task management system. Users can register, log in, and manage their personal tasks with a beautiful, responsive interface. The application enforces route protection, ensuring only authenticated users can access the dashboard and perform task operations.

##  Technologies Used

- **Next.js 16** - React framework for production
- **TypeScript** - Type-safe JavaScript
- **Firebase Authentication** - Secure user authentication
- **Firebase Firestore** - NoSQL cloud database
- **Tailwind CSS** - Utility-first CSS framework
- **React 19** - UI library

## Features

###  Firebase Authentication
- User registration with email and password
- Secure login functionality
- Session management with Firebase Auth state observer
- Automatic logout and redirect

###  Protected Routes
- Dashboard accessible only to authenticated users
- Automatic redirect to login page for unauthorized access
- Real-time authentication state monitoring

###  CRUD Operations
- **Create**: Add new tasks with title, description, and priority
- **Read**: View all tasks in an organized dashboard
- **Update**: Edit task details and toggle completion status
- **Delete**: Remove tasks from Firestore

###  Personalized Dashboard
- Greeting message displaying user's email address
- User profile component with logout functionality
- Task list filtered by logged-in user

###  User Experience
- Modern, responsive design
- Real-time task updates
- Priority-based task organization (Low, Medium, High)
- Task completion tracking with checkboxes

##  Screenshots

### Login Page
![Login Page]<img width="1366" height="633" alt="screencapture-fire-todo-mu-vercel-app-2025-12-04-18_38_08" src="https://github.com/user-attachments/assets/3f86ad00-fa16-4010-9fb1-112dea1d65a2" />

*Secure login interface with email and password authentication*

### Dashboard
![Dashboard]<img width="1366" height="1205" alt="screencapture-localhost-3000-dashboard-2025-12-04-18_18_04" src="https://github.com/user-attachments/assets/bba31697-fcb6-40ba-99ea-75ca99d87170" />

*Personalized dashboard showing user greeting and task management interface*

##  Setup Instructions

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Firebase project with Authentication and Firestore enabled

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/ingdia/FireTodo
   cd FireTodo/my-task-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase Configuration**
   
   Create a `.env.local` file in the root directory and add your Firebase configuration:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
   ```

   To get these values:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Select your project
   - Click on the gear icon ⚙️ → Project settings
   - Scroll down to "Your apps" section
   - Copy the config values from the Firebase SDK snippet

4. **Configure Firebase Services**
   
   In Firebase Console:
   - Enable **Email/Password** authentication:
     - Go to Authentication → Sign-in method
     - Enable "Email/Password"
   
   - Set up **Firestore Database**:
     - Go to Firestore Database
     - Create database in production mode
     - Set up security rules (see below)




5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🌐 Deployment Link

**Live Application**: [https://fire-todo-zeta.vercel.app](https://fire-todo-zeta.vercel.app)

### Deploying to Vercel

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Add environment variables in Vercel project settings
4. Deploy!

##  Testing Credentials

For evaluation purposes, you can use the following demo account:

- **Email**: `testuser@gmail.com`
- **Password**: `test1234`

> **Note**: This account exists in Firebase Authentication with sample tasks in Firestore for demonstration purposes.

##  Project Structure

```
my-task-app/
├── src/
│   ├── app/
│   │   ├── (auth)/          # Authentication pages
│   │   │   ├── login/       # Login page
│   │   │   ├── register/    # Registration page
│   │   │   └── auth.ts      # Auth functions
│   │   ├── api/
│   │   │   └── tasks/       # API routes for CRUD operations
│   │   ├── components/      # Reusable components
│   │   │   ├── Navbar.tsx
│   │   │   ├── userProfile.tsx
│   │   │   └── EditTaskModel.tsx
│   │   ├── dashboard/       # Dashboard page and components
│   │   │   ├── page.tsx
│   │   │   ├── TaskForm.tsx
│   │   │   ├── TaskList.tsx
│   │   │   └── TaskCard.tsx
│   │   ├── lib/
│   │   │   └── firebaseConfig.ts  # Firebase configuration
│   │   └── types/
│   │       └── taskTypes.ts       # TypeScript interfaces
├── public/                  # Static assets
├── .env.local              # Environment variables (not in git)
└── package.json
```

## Key Features Explained

### Authentication Flow
1. Users register with email and password
2. Upon successful registration, redirect to login page
3. After login, redirect to dashboard
4. Logout redirects back to login page

### Task Management
- Each task contains:
  - **Title**: Task name
  - **Description**: Detailed task information
  - **Priority**: Low, Medium, or High
  - **Completed**: Boolean status
  - **userEmail**: Associated user email

### Data Security
- Tasks are user-specific (filtered by userEmail)
- Protected routes prevent unauthorized access
- Firestore security rules enforce data isolation

##  Troubleshooting

### Common Issues

**Firebase initialization error**
- Check that all environment variables are set correctly
- Verify Firebase project settings

**Authentication not working**
- Ensure Email/Password is enabled in Firebase Console
- Check browser console for error messages

**Tasks not displaying**
- Verify Firestore security rules
- Check that userEmail is being saved with tasks
- Ensure you're logged in with a valid account

**Build errors**
- Run `npm install` to ensure all dependencies are installed
- Check TypeScript errors with `npm run lint`

##  Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint



