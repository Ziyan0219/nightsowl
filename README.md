# 🦉 Night Owl - Safe Rides After Dark

A semi-autonomous moped ride-sharing app designed specifically for safe nighttime travel. Built with React, Tailwind CSS, and Framer Motion.

## ✨ Features

### Complete User Flow Implemented:
1. **Sign In Screen** - Elegant authentication with staggered animations and starfield background
2. **Home/Map View** - Dark-themed map showing available mopeds with real-time locations
3. **Destination Input** - Smart search with saved places and recent locations
4. **Route Selection** - Compare 3 routes with detailed safety metrics (lighting, population, crime)
5. **QR Scanner** - Animated scanner to unlock moped
6. **Active Ride** - Real-time ride tracking with speed, ETA, and emergency buttons
7. **Menu Drawer** - Slide-in navigation with user profile and settings

### Design Features:
- **Warm Dark Theme** - Night-optimized color palette easy on the eyes
- **Smooth Animations** - Framer Motion powered micro-interactions
- **Safety-First Design** - Visual safety metrics with color-coded indicators
- **Bottom Sheet** - Swipeable list of nearby mopeds with battery and distance info

## 🎨 Design Highlights

- **Typography**: Space Grotesk (headers) + IBM Plex Sans (body) + JetBrains Mono (numbers)
- **Colors**: Warm amber accents (#ff9f43) on deep blue-black backgrounds
- **Animations**: 300-400ms transitions with staggered reveals
- **Accessibility**: High contrast ratios, 44px+ touch targets, screen reader support

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm installed

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## 📱 Complete User Journey

### 1. Sign In (`/signin`)
- Email/password authentication
- Social login options (Google, Apple)
- Animated owl logo with pulsing glow
- Subtle starfield parallax background

### 2. Home - Map View (`/home`)
- Dark-themed map with 5 available mopeds
- User location indicator with pulsing animation
- Interactive moped markers with battery percentage
- Draggable bottom sheet with moped list
- Tap "Reserve This Moped" → Navigate to destination

### 3. Destination Input (`/destination`)
- Large "Where to?" search bar with autocomplete
- Quick select: Current Location
- Saved places (Home, Work)
- Recent destinations
- Search suggestions
- Select destination → View routes

### 4. Route Selection (`/routes`) ⭐ KEY SCREEN
- Map showing 3 different routes (A, B, C)
- **Route A (Balanced)**: Amber color, 2.4mi, 12min, Safety 8.5/10
- **Route B (Safest)**: Green color, 2.8mi, 14min, Safety 9.2/10 [Default]
- **Route C (Fastest)**: Yellow color, 2.1mi, 10min, Safety 7.8/10

Each route card displays:
- Distance & estimated time
- Overall safety score (out of 10)
- Lighting percentage (street lights)
- Population density (pedestrian activity)
- Crime rate safety score
- Visual progress bars with color coding

Safety legend available via info button

### 5. QR Scanner (`/scan`)
- Full-screen camera view
- Animated scanning frame with amber corners
- Pulsing scan line animation
- Auto-detects QR code (3s demo delay)
- Success animation with green checkmark
- Haptic feedback on unlock

### 6. Active Ride (`/ride`)
- Full map view with route overlay
- Live progress bar at top
- Real-time stats card:
  - Destination name & ETA
  - Distance remaining
  - Time elapsed
  - Current speed (mph)
- Quick action buttons:
  - Share ride status
  - Emergency contact
  - Help & support
- "End Ride" button with confirmation modal
- Animated current position marker

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animation library
- **React Router** - Navigation
- **Lucide React** - Icon library

## 🎯 Project Structure

```
src/
├── components/
│   ├── Button.jsx          # Reusable button with variants
│   ├── Input.jsx           # Form input with icons
│   ├── Logo.jsx            # Animated Night Owl logo
│   ├── MapView.jsx         # Map interface with moped markers
│   └── BottomSheet.jsx     # Swipeable moped list
├── pages/
│   ├── SignIn.jsx          # Authentication screen
│   ├── Home.jsx            # Main map/home screen
│   ├── Destination.jsx     # Destination search & selection
│   ├── RouteSelection.jsx  # Compare routes with safety metrics
│   ├── QRScanner.jsx       # Scan moped QR code
│   └── ActiveRide.jsx      # Live ride tracking
├── App.jsx                 # Route configuration
├── main.jsx                # App entry point
└── index.css               # Global styles and variables
```

## 🎨 Design System

### Color Palette

```css
--bg-base: #0a0e1a          /* Deep night blue-black */
--bg-elevated: #141824      /* Slightly lighter surfaces */
--bg-card: #1a1f2e         /* Card backgrounds */

--accent-primary: #ff9f43   /* Warm amber */
--accent-safe: #26de81      /* Soft green */
--accent-caution: #feca57   /* Warm yellow */
--accent-alert: #ee5a6f     /* Soft coral */

--text-primary: #e4e9f2     /* Soft white */
--text-secondary: #a5b4cb   /* Muted blue-gray */
--text-tertiary: #6b7a94    /* Subtle hierarchy */
```

### Typography Scale

- **Headers**: 32px+ (Space Grotesk 700-800)
- **Body**: 16px (IBM Plex Sans 400-500)
- **Numbers/Stats**: JetBrains Mono 500
- **Letter spacing**: +0.5px for night readability

---

## 🧩 Component Architecture & Design Philosophy

### Core Reusable Components

#### 1. `Button.jsx` - Unified Action Component
**Purpose**: Consistent interactive elements across the app

**Variants**:
- `primary`: Solid amber background, high-contrast (CTAs like "Sign In", "Continue")
- `secondary`: Transparent with border, subtle (Cancel, Back actions)
- `danger`: Red/coral for destructive actions ("End Ride")

**Reusable Props**:
```javascript
<Button
  variant="primary"
  onClick={handleAction}
  disabled={false}
  className="custom-classes"
>
  Button Text
</Button>
```

**Design Decisions**:
- Minimum 48px height for accessibility (thumb-friendly)
- `whileTap` and `whileHover` animations for tactile feedback
- `disabled` state with 50% opacity
- All transitions use 300ms duration for consistency

**When to Use**:
- Any user action that triggers navigation or state change
- Use `primary` for main actions, `secondary` for alternatives
- Use `danger` only for destructive/critical actions

---

#### 2. `Input.jsx` - Form Input with Icon Support
**Purpose**: Standardized text input with visual hierarchy

**Features**:
- Optional left icon (uses Lucide icons)
- 56px height for easy targeting
- Focus state with amber border
- Backdrop blur effect for depth

**Reusable Props**:
```javascript
<Input
  type="text"
  placeholder="Search..."
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  icon={Search}  // Lucide icon component
/>
```

**Design Decisions**:
- Icons always 20px, positioned 16px from left
- Input text is 16px minimum (night vision friendly)
- Focus scales input by 1% for subtle feedback
- Placeholder uses `text-tertiary` color for hierarchy

**When to Use**:
- Email/password fields (SignIn)
- Search bars (Destination, Home)
- Any text input requiring visual consistency

---

#### 3. `Logo.jsx` - Animated Brand Identity
**Purpose**: Night Owl branding with scalable sizes

**Sizes**:
- `small`: 40px (top nav bars)
- `medium`: 64px (cards, secondary placements)
- `large`: 96px (splash screens, sign-in)

**Features**:
- Pulsing glow animation (3s loop)
- Animated "owl eyes" with staggered timing
- Optional subtitle text (only on `large`)

**Reusable Props**:
```javascript
<Logo
  size="large"  // 'small' | 'medium' | 'large'
  animate={true}  // Enable pulsing animation
/>
```

**Design Decisions**:
- Outer glow uses `bg-accent-primary/20` with blur
- Eyes are 2px dots with glow animation
- Subtitle only shown on large to avoid clutter
- Animation delay creates "blinking" effect

**When to Use**:
- Top navigation bars (`small`)
- Loading states (`medium` with animate)
- Branding moments (`large` on sign-in, onboarding)

---

#### 4. `MapView.jsx` - Interactive Moped Map
**Purpose**: Display available mopeds with location markers

**Features**:
- Dark-themed simulated map with grid
- Pulsing moped markers (animated)
- User location indicator (amber dot)
- Selected moped info card (bottom overlay)
- "My Location" button (fixed bottom-right)

**Reusable Props**:
```javascript
<MapView
  onMopedSelect={(moped) => handleSelection(moped)}
/>
```

**Data Structure**:
```javascript
{
  id: 1,
  lat: 40.7580,
  lng: -73.9855,
  battery: 85,  // percentage
  distance: '0.2 mi'
}
```

**Design Decisions**:
- Map uses gradient + SVG grid (no external map API needed for demo)
- Markers pulse with 2s interval, staggered by index
- Selected marker scales 1.25x with amber background
- Info card slides up from bottom (100px offset)

**When to Use**:
- Home screen (main map view)
- Active ride screen (route overlay)
- Any screen requiring location visualization

---

#### 5. `BottomSheet.jsx` - Draggable Content Overlay
**Purpose**: Vertical swipeable panel for contextual content

**States**:
- **Collapsed**: Shows preview (25% height)
- **Expanded**: Full list (60vh max-height)

**Features**:
- Drag-to-expand/collapse (spring physics)
- Backdrop overlay when expanded
- Snap-to-state on drag end
- Scrollable content area

**Reusable Props**:
```javascript
<BottomSheet
  onMopedSelect={(moped) => reserveMoped(moped)}
/>
```

**Design Decisions**:
- Handle bar (12px wide, 1.5px thick) for affordance
- Drag threshold: >100px offset or >500px velocity
- Spring animation (damping: 30, stiffness: 300)
- Cards have staggered reveal (80ms delay)

**When to Use**:
- Home screen (moped list)
- Any screen needing collapsible content panel
- Filters, options, or secondary information

---

### Page-Level Components Design Patterns

#### `RouteSelection.jsx` - Safety Metrics Visualization
**Key Pattern**: Comparative card layout with data-driven visuals

**Component Breakdown**:
1. **RouteCard**: Individual route with safety breakdown
2. **SafetyMetric**: Reusable progress bar component
3. **LegendItem**: Icon + description for safety legend

**Reusable Pattern**:
```javascript
<SafetyMetric
  icon={Lightbulb}
  label="Lighting"
  value={85}  // 0-100 percentage
  color="#26de81"  // Dynamic based on value
/>
```

**Color Logic**:
```javascript
const getMetricColor = (value) => {
  if (value > 85) return '#26de81'  // Excellent (green)
  if (value > 70) return '#ffd93d'  // Good (yellow)
  return '#ff9f43'  // Moderate (amber)
}
```

**Design Decisions**:
- Default to safest route (Route B)
- Selected card has 2px colored border + 2% scale
- Progress bars animate from 0 to value (800ms ease-out)
- Safety score uses semantic colors (9+ green, 8+ yellow, <8 amber)

**Reuse Strategy**:
- `SafetyMetric` can be used anywhere needing progress visualization
- Icon + label + value pattern works for any metric type
- Color-coding logic applicable to all safety features

---

#### `QRScanner.jsx` - Scanning Animation Pattern
**Key Pattern**: Corner-based scanning frame with state transitions

**States**:
1. **Scanning**: Animated corners + scan line
2. **Success**: Green checkmark + confirmation text

**Reusable Elements**:
- Corner brackets (4 divs, absolute positioned)
- Scan line animation (top: 30% → 70% → 30%)
- Mask overlay (SVG with cutout)

**Design Decisions**:
- Scanning frame is 70% width (max 384px)
- Corners are 64px × 64px, 4px border
- Success state waits 1.5s before navigation
- Flashlight toggle affects visual state (not functional in demo)

**Reuse Strategy**:
- Scanning pattern applicable to any AR/camera feature
- Corner animation can be used for focus indicators
- State transition pattern works for multi-step confirmations

---

#### `ActiveRide.jsx` - Real-Time Data Display
**Key Pattern**: Live updating metrics with visual feedback

**Sub-Components**:
- **StatBox**: Small metric card (icon + value + label)
- **QuickActionButton**: Floating action buttons

**Reusable StatBox**:
```javascript
<StatBox
  icon={Navigation}  // Icon component or emoji string
  label="Remaining"
  value="2.4 mi"
/>
```

**Design Decisions**:
- Stats update every 1 second (useEffect timer)
- Progress bar at top shows completion percentage
- Current position marker has dual animation (pulse + float)
- Modal requires explicit confirmation for destructive action

**Reuse Strategy**:
- `StatBox` works for any key-value metric display
- Quick action pattern suits emergency/utility features
- Progress bar pattern applicable to any time-based task

---

## 🔄 State Management Patterns

### Navigation State Flow
```
SignIn → Home → Destination → RouteSelection → QRScanner → ActiveRide
```

**Data Passed Between Screens**:
- `Home → Destination`: Moped ID (selected moped)
- `Destination → RouteSelection`: Destination object `{name, address}`
- `RouteSelection → QRScanner`: Selected route + destination
- `QRScanner → ActiveRide`: Route + destination + moped data

**Pattern**:
```javascript
navigate('/next-screen', {
  state: { route, destination, moped }
})

// In receiving component:
const location = useLocation()
const route = location.state?.route
```

**Why This Works**:
- Simple prop drilling for short flows
- No global state needed for MVP
- Easy to trace data flow for debugging
- Can migrate to Context/Redux if needed

---

## 🎯 Animation Timing Standards

**Consistency Rules** (ALL animations follow these):

| Animation Type | Duration | Easing | Use Case |
|---------------|----------|--------|----------|
| Page transitions | 400ms | ease-out | Screen changes |
| Card reveals | 300ms | ease-out | Content appearing |
| Hover effects | 200ms | ease-in-out | Interactive feedback |
| Button press | 150ms | ease-out | Tactile response |
| Loading states | 800ms | ease-out | Progress bars, counts |
| Decorative | 2-3s | ease-in-out | Pulsing, ambient |

**Stagger Delays**:
- List items: 80-100ms between each
- Form fields: 100ms between each
- Menu items: 50ms between each

**Motion Values**:
- Scale on press: 0.95-0.98 (subtle)
- Scale on hover: 1.02-1.05 (noticeable)
- Translate on slide: Full viewport width
- Opacity transitions: 0 ↔ 1 (no intermediates)

---

## 🔧 Extending the App

### Adding a New Screen

1. **Create page component** in `src/pages/`
2. **Add route** to `src/App.jsx`
3. **Follow design patterns**:
   - Use existing components (`Button`, `Input`, etc.)
   - Match color palette from `index.css`
   - Use consistent animation timings
   - Include loading/error states

4. **Navigation pattern**:
```javascript
import { useNavigate } from 'react-router-dom'

const navigate = useNavigate()
navigate('/new-screen', { state: { data } })
```

### Adding a New Reusable Component

1. **Define clear props interface**
2. **Include variant options** (if applicable)
3. **Add Framer Motion** for interactions
4. **Use Tailwind utilities** (avoid inline styles)
5. **Document in README** with examples

**Template**:
```javascript
import { motion } from 'framer-motion'

const NewComponent = ({
  variant = 'default',
  onClick,
  children
}) => {
  return (
    <motion.div
      className="component-styles"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  )
}

export default NewComponent
```

---

## 📋 Code Quality Standards

### Component Organization
```javascript
// 1. Imports (grouped)
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Icon } from 'lucide-react'

// 2. Component definition
const ComponentName = ({ props }) => {
  // 3. Hooks (useState, useNavigate, etc.)
  const navigate = useNavigate()
  const [state, setState] = useState(initial)

  // 4. Event handlers
  const handleAction = () => { }

  // 5. Render with clear sections
  return (
    <div>
      {/* Top Bar */}
      {/* Main Content */}
      {/* Bottom Actions */}
    </div>
  )
}

// 6. Sub-components (if needed)
const SubComponent = ({ props }) => { }

// 7. Export
export default ComponentName
```

### Naming Conventions
- **Components**: PascalCase (`RouteSelection`, `MapView`)
- **Functions**: camelCase (`handleMopedSelect`, `getMetricColor`)
- **Constants**: UPPER_SNAKE_CASE (for config) or camelCase (for data)
- **CSS Classes**: Tailwind utilities (no custom class names)

---

## 🧪 Testing the App

### Manual Test Checklist

**Sign In Flow**:
- [ ] Enter email/password → Should navigate to Home
- [ ] Social buttons → Should show placeholder action

**Home → Destination**:
- [ ] Click moped marker → Should show info card
- [ ] Click "Reserve" → Should navigate to Destination
- [ ] Bottom sheet drag → Should expand/collapse smoothly

**Destination → Routes**:
- [ ] Search bar autofocus → Should type smoothly
- [ ] Select location → Should navigate to RouteSelection
- [ ] Back button → Should return to Home

**Route Selection → Scan**:
- [ ] Default route → Should be Route B (green, 9.2)
- [ ] Click different route → Should highlight with border
- [ ] Safety metrics → Should animate on load
- [ ] Info button → Should show legend modal
- [ ] Continue button → Should navigate to Scanner

**Scanner → Ride**:
- [ ] Scanning animation → Should show pulsing corners
- [ ] After 3s → Should show success checkmark
- [ ] Success → Should auto-navigate to ActiveRide

**Active Ride**:
- [ ] Stats → Should update every second
- [ ] Progress bar → Should fill as distance decreases
- [ ] End Ride → Should show confirmation modal
- [ ] Confirm End → Should navigate to completion screen

---

## 🎓 Learning Resources

### Understanding Framer Motion
- **Basic animations**: `initial`, `animate`, `exit`
- **Gestures**: `whileHover`, `whileTap`, `drag`
- **Stagger children**: `staggerChildren` in variants
- **Spring physics**: `type: 'spring'`, `damping`, `stiffness`

**Key Files to Study**:
- `SignIn.jsx` - Staggered list animations
- `BottomSheet.jsx` - Drag gestures + spring physics
- `QRScanner.jsx` - Scan line + state transitions
- `ActiveRide.jsx` - Continuous animations (progress bar)

### Tailwind CSS Patterns
- **Responsive**: `sm:`, `md:`, `lg:` prefixes
- **Dark mode**: Already implemented via base colors
- **Arbitrary values**: `w-[70%]`, `h-[56px]` for precise sizing
- **Custom colors**: Defined in `tailwind.config.js`

**Key Files to Study**:
- `tailwind.config.js` - Color system + fonts
- `index.css` - Global styles + CSS variables
- Any component - Utility-first styling examples

---

## 🚀 Future Enhancements

### Phase 2 (Backend Integration)
- [ ] Real authentication with JWT tokens
- [ ] Live moped location updates (WebSocket)
- [ ] Actual route calculation API (Google Maps / Mapbox)
- [ ] Real safety data from crime APIs
- [ ] Payment processing integration

### Phase 3 (Advanced Features)
- [ ] Ride history with detailed analytics
- [ ] User ratings and reviews
- [ ] Promo codes and referrals
- [ ] Push notifications for ride status
- [ ] Emergency contact auto-alert system
- [ ] Offline mode with cached maps

### Phase 4 (Mobile Native)
- [ ] React Native port with Expo
- [ ] Real camera QR scanning (react-native-camera)
- [ ] GPS tracking with react-native-maps
- [ ] Haptic feedback (React Native Haptic)
- [ ] Biometric authentication (Face ID / Touch ID)

---

## 📄 License

This is a demo project for the Night Owl concept.

## 🙏 Credits

Design specifications based on Night Owl brand guidelines emphasizing safety, warmth, and nighttime usability.
