# Quickhire Job Board - Complete Pages Guide

## Overview
Quickhire is a fully functional job board application built with Next.js and shadcn/ui. The application includes a public landing page, job listings with search/filter, job detail pages with applications, and an admin panel for managing jobs.

## Public Pages

### 1. Home Page (`/`)
- **Route:** `/app/page.tsx`
- **Features:**
  - Hero section with job search functionality
  - Featured job categories section
  - Company showcase
  - Latest job listings
  - Call-to-action buttons
- **Components:** Header, Hero, Companies, Categories, PostJobs, FeaturedJobs, LatestJobs, Footer

### 2. Job Listings Page (`/jobs`)
- **Route:** `/app/jobs/page.tsx`
- **Features:**
  - Browse all available job listings
  - Search by job title or company
  - Filter by category (Design, Sales, Marketing, Engineering, etc.)
  - Filter by location
  - Responsive grid layout (1 column mobile, 2 columns tablet, 2 columns desktop)
  - Job count display
- **Components:** JobListingClient, JobCard
- **Search/Filter:** Real-time filtering with 3 independent filters

### 3. Job Detail Page (`/jobs/[id]`)
- **Route:** `/app/jobs/[id]/page.tsx`
- **Features:**
  - Full job description and requirements
  - Job details (location, type, salary)
  - Apply Now form on the right sidebar
  - Back to jobs navigation
  - Dynamic metadata for SEO
- **Components:** ApplyForm
- **Form Fields:**
  - Name (required)
  - Email (required)
  - Resume URL (required)
  - Cover Note (required)

## Admin Pages

### 4. Admin Login Page (`/admin/login`)
- **Route:** `/app/admin/login/page.tsx`
- **Features:**
  - Simple login form
  - Demo credentials displayed
  - Session-based authentication (localStorage)
- **Components:** AdminLoginForm
- **Demo Credentials:**
  - Username: `admin`
  - Password: `password`

### 5. Admin Dashboard (`/admin/dashboard`)
- **Route:** `/app/admin/dashboard/page.tsx`
- **Features:**
  - Protected route (redirects to login if not authenticated)
  - View all job listings in a table
  - Delete job listings
  - Quick add new job button
  - Job statistics (total jobs count)
- **Components:** AdminDashboardClient
- **Actions:** Delete, View (coming soon)

### 6. Add New Job Page (`/admin/add-job`)
- **Route:** `/app/admin/add-job/page.tsx`
- **Features:**
  - Protected route (redirects to login if not authenticated)
  - Form to create new job listings
  - Rich form fields
- **Components:** JobForm
- **Form Fields:**
  - Job Title (required)
  - Company Name (required)
  - Category dropdown (Design, Sales, Marketing, Engineering, Business, Human Resource, Finance)
  - Location (required)
  - Salary Range (required)
  - Job Type dropdown (Full-time, Part-time, Contract, Internship)
  - Job Description (required)
  - Requirements (dynamic, minimum 1 required)

## API Routes

### Jobs API
- **GET** `/api/jobs` - Get all jobs
- **POST** `/api/jobs` - Create a new job
- **GET** `/api/jobs/[id]` - Get job by ID
- **DELETE** `/api/jobs/[id]` - Delete job by ID

### Applications API
- **POST** `/api/applications` - Submit a job application
- **GET** `/api/applications?jobId={id}` - Get applications for a job

## Data Storage

The application uses a file-based JSON storage system located in the `/data` directory:
- `jobs.json` - Stores all job listings
- `applications.json` - Stores all job applications

Initial seed data includes 8 sample jobs across various categories.

## Components

### Shared Components
- **Header** - Navigation component with links to Home, Jobs, Admin
- **JobCard** - Displays job preview with title, company, location, type, salary
- **ApplyForm** - Job application form with validation
- **JobListingClient** - Client-side job listing with search/filter
- **AdminDashboardClient** - Admin dashboard with job management
- **AdminLoginForm** - Admin login form
- **JobForm** - Form for creating new jobs

## Styling

All components use:
- **Color Palette:**
  - Primary: `#4f46e5` (Deep Indigo)
  - Accent: `#3b82f6` (Bright Blue)
  - Neutral backgrounds and text colors
- **Typography:** Geist font for body and headings
- **Responsive Design:** Mobile-first approach with Tailwind CSS
- **Component Library:** shadcn/ui buttons, inputs, and form elements

## Navigation Flow

```
Home (/)
├── Header with navigation
├── Hero section with search
├── Job Listings (/jobs)
│   └── Job Detail (/jobs/[id])
│       └── Apply Form
├── Admin (/admin)
│   └── Login (/admin/login)
│       └── Dashboard (/admin/dashboard)
│           └── Add Job (/admin/add-job)
└── Footer with links
```

## Features Summary

✓ Public job listing with search and advanced filters
✓ Job details page with full description and requirements
✓ Job application form with email capture
✓ Admin login system (demo credentials)
✓ Admin dashboard for job management
✓ Add/create new job listings
✓ Delete job listings
✓ Fully responsive design
✓ Modern UI with Quickhire branding
✓ File-based data persistence

## Getting Started

1. Navigate to the home page `/`
2. Click "Find Jobs" or "Explore Jobs" to browse listings
3. Use filters to narrow down jobs
4. Click "View Details" to see full job information
5. Click "Apply Now" to submit an application
6. For admin: Visit `/admin/login` with credentials `admin/password`
7. In admin dashboard: Add, view, and delete job listings

## Environment Variables

Create a `.env.local` file with:
```
NEXT_PUBLIC_URL=http://localhost:3000
```

This is optional and defaults to localhost:3000 for development.
