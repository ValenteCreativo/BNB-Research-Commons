# BNB Research Commons - Frontend

Migration & safety-focused Next.js 14 frontend for the autonomous research funding system.

## 🎨 Design Philosophy

- **Black + #FEE900** (BNB Yellow) color palette
- Focused and research-grade
- Research-grade, serious aesthetic
- Subtle particles background effect
- Zero clutter, maximum clarity

## 🚀 Quick Start

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Frontend runs on `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
frontend/
├── app/
│   ├── page.tsx                # Landing page
│   ├── apply/page.tsx          # Grant application form
│   ├── treasury/page.tsx       # Treasury dashboard
│   ├── grants/page.tsx         # Grants list
│   ├── grant/[id]/page.tsx     # Grant detail page
│   ├── outputs/page.tsx        # Public outputs
│   ├── layout.tsx              # Global layout
│   └── globals.css             # Global styles
├── components/
│   ├── Navbar.tsx              # Navigation bar
│   ├── Footer.tsx              # Footer
│   ├── ParticlesBackground.tsx # Animated background
│   ├── GrantCard.tsx           # Grant display card
│   ├── MilestoneCard.tsx       # Milestone with submission
│   ├── Button.tsx              # Button component
│   ├── Input.tsx               # Input component
│   ├── Modal.tsx               # Modal dialog
│   ├── ProgressBar.tsx         # Progress indicator
│   └── Section.tsx             # Section wrapper
└── lib/
    └── api.ts                  # API client for backend
```

## 🌐 Pages

### 1. Landing Page (/)
- Hero section with title and CTAs
- Research → IP section
- Treasury Funding section
- Milestones section
- Public Outputs section
- Particles background

### 2. Apply for Grant (/apply)
- Project information form
- Dynamic milestone creation
- LATAM region selector
- Real-time total calculation
- Form validation

### 3. Treasury (/treasury)
- Treasury balance display
- Contribution modal
- Recent contributions table
- Funded projects grid

### 4. Grants List (/grants)
- All grants grid view
- Grant statistics
- Filter by status
- Grant cards with progress

### 5. Grant Detail (/grant/[id])
- Grant header with status
- Funding statistics
- Milestone list
- Submit deliverable modal
- AI verification flow
- Progress tracking

### 6. Public Outputs (/outputs)
- Completed grants showcase
- Research deliverables
- On-chain verification
- Open-access outputs

## 🔌 API Integration

Backend URL configured in `.env.local`:

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

All API calls go through `lib/api.ts` client with type-safe functions.

## 🎨 Design System

### Colors
- Background: `#000000` (Black)
- Primary Accent: `#FEE900` (BNB Yellow)
- Text: `neutral-100` to `neutral-400`
- Borders: `white` with opacity `0.05` to `0.10`

### Typography
- Font: Inter (Sans-serif)
- Technical content: Monospace

### Components
- Clean, purposeful design
- No unnecessary animations
- Subtle hover effects
- Focus on content

## 🌟 Features

### Particles Background
- 30 particles with subtle movement
- Low opacity (#FEE900 at 0.04)
- Network connections between particles
- Non-intrusive, enhances aesthetic

### Toast Notifications
- Success/error feedback
- Non-blocking UI
- Consistent styling with theme

### Responsive Design
- Mobile-first approach
- Breakpoints: sm, md, lg
- Grid layouts adapt to screen size

### Loading States
- Skeleton loaders
- Disabled states
- Loading spinners
- Progress indicators

## 📊 Data Flow

1. **User Action** → Component
2. **Component** → API Client (`lib/api.ts`)
3. **API Client** → Backend (`http://localhost:3001/api`)
4. **Backend** → Response
5. **Component** → Update UI
6. **Toast** → User Feedback

## 🔧 Development

### Adding New Pages

1. Create page file in `app/` directory
2. Use server components where possible
3. Use `'use client'` directive for interactivity
4. Follow existing patterns

### Adding New Components

1. Create component in `components/`
2. Use TypeScript interfaces
3. Follow design system
4. Make reusable and composable

### Styling Guidelines

- Use Tailwind CSS classes
- Follow existing color palette
- Maintain consistent spacing
- Use semantic HTML

## 🚀 Deployment

### Vercel (Recommended)

```bash
vercel --prod
```

### Environment Variables

Set in Vercel dashboard:
- `NEXT_PUBLIC_API_URL` - Backend API URL

### Build Check

```bash
npm run build
```

Ensure no TypeScript or build errors.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎯 Performance

- Optimized bundle size
- Server-side rendering where possible
- Lazy loading for heavy components
- Efficient re-renders

## ✅ Quality Checklist

- [x] All pages implemented
- [x] Responsive design
- [x] TypeScript types
- [x] API integration
- [x] Error handling
- [x] Loading states
- [x] Toast notifications
- [x] Particles background
- [x] Clean code
- [x] Focused design

## 🔗 Integration with Backend

Make sure backend is running on `http://localhost:3001`:

```bash
cd ../
npm run dev
```

Both frontend and backend should run simultaneously for full functionality.

---

**Built to showcase LATAM regional impact.**
**Powered by Next.js 14 and BNB Chain.**
