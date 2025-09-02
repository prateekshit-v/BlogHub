# BlogHub - Modern Blogging Platform

A comprehensive blogging website built with Next.js, featuring full CRUD operations, modern UI design, and PostgreSQL database integration via Supabase.

## 🚀 Features

### Core Functionality
- **Full CRUD Operations**: Create, read, update, and delete blog posts
- **RESTful API**: Built-in Next.js API routes for backend functionality
- **Database Integration**: PostgreSQL database via Supabase
- **Form Validation**: Comprehensive client-side and server-side validation
- **Error Handling**: Proper error handling throughout the application

### User Interface
- **Modern Design**: Clean, responsive design with Tailwind CSS
- **Post Cards**: Beautiful card-based layout for post listings
- **Rich Forms**: User-friendly forms for creating and editing posts
- **Loading States**: Smooth loading indicators and skeleton screens
- **Delete Confirmation**: Modal confirmation for destructive actions

### Technical Features
- **TypeScript**: Full type safety throughout the application
- **Component Architecture**: Modular, reusable React components
- **Responsive Design**: Mobile-first approach with proper breakpoints
- **SEO Optimized**: Proper meta tags and semantic HTML

## 🛠️ Technology Stack

- **Frontend**: Next.js 13+ (React framework)
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL (via Supabase)
- **Styling**: Tailwind CSS
- **Validation**: Zod + React Hook Form
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## 📁 Project Structure

```
├── app/
│   ├── api/posts/           # API routes for CRUD operations
│   ├── posts/               # Post-related pages
│   │   ├── create/          # Create post page
│   │   └── [id]/           # Dynamic post pages (view, edit)
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Home page
├── components/
│   ├── ui/                  # Reusable UI components
│   ├── delete-confirmation.tsx
│   ├── navbar.tsx
│   ├── post-card.tsx
│   └── post-form.tsx
├── lib/
│   ├── api.ts               # API client functions
│   ├── supabase.ts          # Supabase configuration
│   ├── utils.ts             # Utility functions
│   └── validations.ts       # Zod schemas
└── supabase/
    └── migrations/          # Database migration files
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Supabase account (free tier available)

### Database Setup
1. Click the "Connect to Supabase" button in the top right of Bolt
2. The database migration will automatically create the required `posts` table

### Environment Variables
1. Copy `.env.example` to `.env.local`
2. Add your Supabase credentials (automatically provided when connected to Supabase)

### Running the Application
The development server is already running. Your blogging platform is ready to use!

## 🏗️ Database Schema

### Posts Table
```sql
CREATE TABLE posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL CHECK (length(title) > 0),
  content text NOT NULL CHECK (length(content) > 0),
  author text NOT NULL CHECK (length(author) > 0),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
```

## 🔧 API Endpoints

### Posts API
- `GET /api/posts` - Retrieve all posts
- `POST /api/posts` - Create a new post
- `GET /api/posts/[id]` - Retrieve a specific post
- `PUT /api/posts/[id]` - Update a specific post
- `DELETE /api/posts/[id]` - Delete a specific post

## 📱 Pages

- **Home (`/`)**: List all blog posts with search and pagination
- **Create Post (`/posts/create`)**: Form to create a new blog post
- **View Post (`/posts/[id]`)**: Display individual blog post
- **Edit Post (`/posts/[id]/edit`)**: Form to edit existing blog post

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3B82F6) - Used for primary actions and links
- **Secondary**: Slate - Used for text and secondary elements
- **Success**: Green - Used for success states
- **Error**: Red - Used for error states and destructive actions
- **Warning**: Yellow - Used for warning states

### Typography
- **Font Family**: Inter (clean, modern sans-serif)
- **Headings**: Bold weights with proper hierarchy
- **Body Text**: Regular weight with good line height
- **UI Text**: Medium weight for labels and buttons

### Components
- **Cards**: Rounded corners with subtle shadows
- **Buttons**: Consistent padding and hover states
- **Forms**: Clean inputs with focus states
- **Loading**: Smooth skeleton screens and spinners

## 🔒 Security Features

- **Input Validation**: Client and server-side validation
- **SQL Injection Protection**: Parameterized queries via Supabase
- **XSS Protection**: Proper data sanitization
- **CSRF Protection**: Built-in Next.js protections

## 📈 Performance Optimizations

- **Code Splitting**: Automatic with Next.js
- **Image Optimization**: Next.js Image component
- **Static Generation**: Where applicable
- **Lazy Loading**: Components loaded on demand

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Support

If you encounter any issues or have questions:
1. Check the existing issues in the repository
2. Create a new issue with detailed information
3. Refer to the Next.js and Supabase documentation

---

Built with ❤️ using Next.js and Supabase