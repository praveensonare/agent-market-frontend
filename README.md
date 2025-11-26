# Agent World - Marketplace for Specialized Agents

A beautiful, modern marketplace platform for AI agents where consumers can find and manage specialized agents, and SMEs can publish and monetize their agent solutions.

## Features

### 🎨 Stunning Login Page
- Beautiful animated background representing the agentic world
- Agents taking over tasks, interacting with each other, and co-living with humans
- Login box positioned on the right with clear, modern design
- User role selection (Consumer or SME)
- Email/password authentication
- Google sign-in integration
- Fully responsive design

### 👤 Consumer Features
- **Dashboard**: Overview of active agents, tasks completed, savings, and efficiency metrics
- **My Agent**: Manage and monitor all your AI agents
  - View agent status, efficiency, and tasks completed
  - Configure agents and view detailed metrics
  - Filter agents by category
- **Analytics**: Track productivity gains and performance
  - Performance trends over time
  - Time saved by category
  - Agent performance metrics
  - AI-powered insights

### 🏢 SME Features
- **Dashboard**: Business overview with revenue, clients, and agent performance
- **My Agent**: Manage your agent portfolio
  - Create and publish new agents
  - Track client usage and revenue per agent
  - View ratings and reviews
  - Monitor growth metrics
- **Analytics**: Business analytics and insights
  - Revenue and client growth trends
  - Top performing agents
  - Client segmentation analysis
  - Market insights and strategic recommendations

### 🎯 Common Features
- **Collapsible Sidebar**: Smooth, animated navigation
  - Home icon for quick dashboard access
  - My Agent section
  - Analytics section
  - User profile menu with Profile, Wallet, and Logout options
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful gradients, smooth animations, and intuitive interface
- **Role-Based Routing**: Automatic redirection based on user role

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Custom Animations** - Smooth transitions and effects

## Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn installed

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd agent-market-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

### Demo Credentials

You can use any email and password to log in. The authentication is mocked for demonstration purposes.

**Try these roles:**
- Select "Consumer" - Redirects to `/user/dashboard`
- Select "SME" - Redirects to `/sme/dashboard`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   └── Sidebar.tsx           # Collapsible sidebar component
├── context/
│   └── AuthContext.tsx       # Authentication context
├── pages/
│   ├── Login.tsx            # Login page
│   ├── consumer/
│   │   ├── Dashboard.tsx    # Consumer dashboard
│   │   ├── Agents.tsx       # Consumer agents page
│   │   └── Analytics.tsx    # Consumer analytics
│   └── sme/
│       ├── Dashboard.tsx    # SME dashboard
│       ├── Agents.tsx       # SME agents page
│       └── Analytics.tsx    # SME analytics
├── App.tsx                  # Main app with routing
├── main.tsx                 # App entry point
└── index.css               # Global styles
```

## Routing

### Public Routes
- `/` - Login page

### Consumer Routes (Protected)
- `/user/dashboard` - Consumer dashboard
- `/user/agent` - My agents management
- `/user/analytics` - Analytics and insights

### SME Routes (Protected)
- `/sme/dashboard` - SME dashboard
- `/sme/agent` - Agent portfolio management
- `/sme/analytics` - Business analytics

## Features Highlight

### Animated Background
The login page features a stunning animated background with:
- Floating agent representations (animated orbs)
- Connection lines showing agent interactions
- Particle effects
- Grid pattern overlay
- Smooth gradient transitions

### Responsive Sidebar
- Collapsible design to maximize screen space
- Smooth animations
- User profile menu with avatar
- Role-based navigation
- Mobile-friendly with overlay

### Rich Dashboard
- Real-time statistics cards
- Interactive charts and graphs
- Recent activity feeds
- Performance metrics
- Call-to-action sections

## Customization

### Colors
Update the Tailwind theme in `tailwind.config.js` to customize the color scheme.

### Dummy Data
All data is currently mocked for demonstration. To integrate with a real backend:
1. Update `AuthContext.tsx` with real API calls
2. Create API service files for each resource
3. Replace mock data with API responses

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
