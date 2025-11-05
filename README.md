# 🛡️ StackGuard - Secure Authentication Flow

[![Next.js](https://img.shields.io/badge/Next.js-15.0-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

A premium, modern authentication application with a luxurious UI, built with Next.js 15, TypeScript, and Tailwind CSS. Features include complete user authentication flow, protected routes, and a stunning glass morphism design.

## 🌟 Live Demo

🔗 **[View Live Demo](https://your-deployment-url.vercel.app)**

## ✨ Key Features

### 🔐 Authentication & Security
- **Complete Auth Flow**: Sign-in and sign-up with toggle functionality
- **Form Validation**: Real-time validation with React Hook Form + Zod
- **Protected Routes**: Route guards for authenticated-only pages
- **Session Management**: Persistent authentication with localStorage
- **Password Confirmation**: Secure password matching validation
- **Error Handling**: Clear, user-friendly error messages

### 🎨 Premium UI/UX
- **Glass Morphism**: Modern frosted glass card effect
- **Animated Background**: Floating gradient blob animations
- **Gradient Effects**: Purple-to-blue gradients on buttons and text
- **Smooth Animations**: Fade-in, scale, and transform effects
- **Interactive States**: Hover, focus, and active state animations
- **Luxury Shadows**: Purple-tinted elevation shadows
- **Responsive Design**: Perfect on mobile, tablet, and desktop

### 📝 Form Features
- **Split Name Fields**: Separate first name and last name inputs
- **Email Validation**: Real-time email format checking
- **Password Strength**: Minimum 6 characters requirement
- **Configuration Key**: 100-1000 character validation with counter
- **Visual Feedback**: Color-coded validation states

### 🔐 User Flow
1. **Authentication Page** (`/`)
   - Public route with sign-in/sign-up toggle
   - Email and password validation
   - Name field for registration
   - Password confirmation on sign-up
   - Error handling for invalid credentials

2. **Configuration Page** (`/configuration`)
   - Protected route (requires authentication)
   - Configuration key input with real-time validation
   - Character counter (100-1000 characters)
   - Visual feedback for validation status
   - Auto-redirect to dashboard on success

3. **Dashboard Page** (`/dashboard`)
   - Protected route (requires authentication + configuration key)
   - User information display
   - Configuration status
   - Security indicators
   - Quick actions

## 🛠️ Tech Stack

### Core Technologies
- **Framework**: [Next.js 15](https://nextjs.org/) - React framework with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework

### Libraries & Tools
- **Form Management**: [React Hook Form](https://react-hook-form.com/) - Performant forms
- **Validation**: [Zod](https://zod.dev/) - TypeScript-first schema validation
- **Icons**: [Lucide React](https://lucide.dev/) - Beautiful icon library
- **State Management**: React Context API - Global state management
- **Image Optimization**: Next.js Image - Automatic image optimization

### UI Components
- Custom components inspired by [shadcn/ui](https://ui.shadcn.com/)
- Button, Input, Card, Label components
- Fully typed with TypeScript
- Accessible and keyboard-navigable

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd StackGuard
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📖 Usage Guide

### Quick Start

1. **Create an Account**
   - Click "Sign up" on the homepage
   - Enter first name, last name, email, and password
   - Confirm your password
   - Click "Create account"

2. **Enter Configuration Key**
   - After sign-up, you'll be redirected to the configuration page
   - Enter a configuration key (100-1000 characters)
   - Example: Any text between 100-1000 characters
   - Click "Save Configuration"

3. **Access Dashboard**
   - You'll be automatically redirected to the dashboard
   - View your user information and configuration status
   - Sign out when done

### Test Credentials

You can create any account through the sign-up flow. Example:
- **Email**: `test@example.com`
- **Password**: `test123`
- **Name**: `Test User`

### Configuration Key Example

```
This is a sample configuration key for StackGuard application. It needs to be between 100 and 1000 characters long to pass validation. This key is used to demonstrate the configuration flow and validation system in the application.
```

## 📁 Project Structure

```
StackGuard/
├── app/
│   ├── configuration/
│   │   └── page.tsx          # Configuration page
│   ├── dashboard/
│   │   └── page.tsx          # Dashboard page
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Sign-in/Sign-up page
│   └── globals.css           # Global styles
├── components/
│   └── ui/                   # Reusable UI components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       └── label.tsx
├── contexts/
│   └── AuthContext.tsx       # Authentication context
├── lib/
│   └── utils.ts              # Utility functions
└── README.md
```

## Features Breakdown

### Authentication System
- Local storage-based authentication (simulated backend)
- User registration with validation
- Secure sign-in flow
- Session persistence
- Sign-out functionality

### Form Validation
- Email format validation
- Password strength requirements (min 6 characters)
- Password confirmation matching
- Configuration key length validation (100-1000 chars)
- Real-time error messages

### Protected Routes
- Automatic redirect for unauthenticated users
- Configuration requirement check
- Seamless navigation flow

### UI/UX Enhancements
- Modern gradient backgrounds
- Smooth transitions and animations
- Loading states
- Success/error notifications
- Responsive design for all screen sizes
- Accessible form controls

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/stackguard.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"
   - Your app will be live in 2-3 minutes!

### Build for Production

```bash
npm run build
npm start
```

## 🎯 Key Highlights

- ✅ **Complete Authentication Flow** - Sign-up, sign-in, and protected routes
- ✅ **Premium UI/UX** - Glass morphism, gradients, and smooth animations
- ✅ **Form Validation** - Real-time validation with helpful error messages
- ✅ **Responsive Design** - Perfect on all devices
- ✅ **TypeScript** - Full type safety throughout
- ✅ **Modern Stack** - Next.js 15, React 18, Tailwind CSS 3
- ✅ **Production Ready** - Optimized and ready to deploy

## 📝 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## 🔒 Security Note

This is a demonstration project using localStorage for authentication. For production use:
- Implement proper backend authentication (JWT, OAuth)
- Use secure HTTP-only cookies
- Add password hashing (bcrypt, argon2)
- Implement rate limiting
- Add CSRF protection
- Use environment variables for sensitive data

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

MIT License - feel free to use this project for learning and development.

## 👤 Author

**StackGuard Frontend Assessment**

## 🙏 Acknowledgments

- Design inspiration from modern SaaS applications
- UI components inspired by [shadcn/ui](https://ui.shadcn.com/)
- Icons by [Lucide](https://lucide.dev/)

---

**Made with ❤️ using Next.js, TypeScript, and Tailwind CSS**
