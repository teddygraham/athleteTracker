# AthleteTracker - Performance Tracking Platform

A modern web application for centralizing athlete performance data, making it accessible to athletes, coaches, and recruiters. Built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Features

### Core Functionality
- **Athlete Profiles** - Comprehensive profiles with bio, academic info, stats, and social links
- **Performance Dashboard** - Sortable/filterable leaderboards for various athletic drills
- **Event Management** - Calendar view with RSVP functionality for performance testing events
- **Verification System** - Badges and indicators for verified performance results
- **Profile Sharing** - Generate shareable links, PDFs, and email profiles to recruiters
- **Mobile-First Design** - Fully responsive interface optimized for all devices

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18.0.0 or higher) - [Download here](https://nodejs.org/)
- **npm** (v8.0.0 or higher) - Comes with Node.js
- **Git** - [Download here](https://git-scm.com/)

## 🛠️ Installation

Follow these steps to get the application running on your local machine:

### 1. Clone the Repository

```bash
git clone https://github.com/teddygraham/athleteTracker.git
cd athleteTracker
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14.2.31
- React 18
- TypeScript
- Tailwind CSS
- date-fns
- lucide-react (for icons)

### 3. Run the Development Server

```bash
npm run dev
```

The application will start and be available at:
- **Local**: http://localhost:3000
- If port 3000 is in use, it will automatically use the next available port (e.g., 3001)

### 4. Open in Browser

Navigate to [http://localhost:3000](http://localhost:3000) in your web browser to see the application.

## 🏗️ Build for Production

To create an optimized production build:

```bash
npm run build
```

Then run the production server:

```bash
npm start
```

## 📁 Project Structure

```
athleteTracker/
├── src/
│   ├── app/                 # Next.js app directory (pages)
│   │   ├── events/          # Event scheduling page
│   │   ├── leaderboards/    # Performance leaderboards
│   │   ├── profile/         # Athlete profile page
│   │   ├── share/           # Profile sharing page
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Home page
│   ├── components/          # Reusable React components
│   │   ├── Layout/          # Navigation and layout components
│   │   └── VerificationBadge.tsx
│   ├── context/             # React Context for state management
│   │   └── AppContext.tsx
│   ├── data/                # Mock data for development
│   │   └── mockData.ts
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/               # Utility functions
│   │   └── formatting.ts
│   └── styles/              # Global CSS styles
│       └── globals.css
├── public/                  # Static assets
├── package.json            # Project dependencies
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── next.config.js          # Next.js configuration
```

## 🎯 Key User Flows

1. **Athlete Registration Flow**
   - Create profile → Add academic/athletic info → Upload videos → View verified results

2. **Event Participation**
   - Browse events → RSVP → Attend event → Results automatically verified → View on leaderboard

3. **Recruiter Workflow**
   - Search athletes → View profiles → Access verified performance data → Contact athletes

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create optimized production build |
| `npm start` | Run production server |
| `npm run lint` | Run ESLint for code quality |

## 🎨 Customization

### Modify Theme Colors
Edit `tailwind.config.js` to customize the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: { /* your colors */ },
      accent: { /* your colors */ }
    }
  }
}
```

### Add New Mock Data
Edit `src/data/mockData.ts` to add more sample athletes, events, or results.

### Environment Variables
Create a `.env.local` file for environment-specific variables:

```bash
NEXT_PUBLIC_API_URL=your_api_url
NEXT_PUBLIC_APP_NAME=AthleteTracker
```

## 📱 Mobile App Considerations

The application is built as a Progressive Web App (PWA) ready:
- Mobile-first responsive design
- Touch-optimized interactions
- Can be added to home screen on mobile devices

## 🐛 Troubleshooting

### Port Already in Use
If you see "Port 3000 is in use", the app will automatically try the next available port, or you can specify a custom port:

```bash
PORT=3001 npm run dev
```

### Installation Issues
If you encounter issues during installation:

1. Clear npm cache:
```bash
npm cache clean --force
```

2. Delete node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
For TypeScript errors during build:
```bash
npm run build -- --no-lint
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🔗 Links

- **Repository**: [https://github.com/teddygraham/athleteTracker](https://github.com/teddygraham/athleteTracker)
- **Issues**: [https://github.com/teddygraham/athleteTracker/issues](https://github.com/teddygraham/athleteTracker/issues)

## 💡 Future Enhancements

- [ ] Backend API integration
- [ ] Real-time notifications
- [ ] Video upload and streaming
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Payment integration for premium features
- [ ] Social features (messaging, teams)
- [ ] Export to college recruiting platforms

---

Built with ❤️ for athletes, coaches, and recruiters