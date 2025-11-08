# Secure Vault Password Manager - Design Guidelines

## Design Approach

**Selected Approach:** Reference-Based + System Hybrid  
**Primary References:** 1Password, Bitwarden, Dashlane (industry-leading password managers)  
**Supporting System:** Material Design principles for data-heavy applications with clear visual feedback

**Key Design Principles:**
1. Security-first visual language with clear state indicators
2. Information hierarchy that prioritizes credential access and security status
3. Consistent password quality feedback across all input contexts
4. Professional, trustworthy aesthetic that conveys reliability

---

## Typography System

**Font Stack:**
- **Primary:** Inter (via Google Fonts CDN) - Clean, highly readable for UI text
- **Monospace:** JetBrains Mono - For passwords, generated codes, and technical data

**Type Scale:**
- Hero/Display: 3xl (30px) - semibold
- Page Titles: 2xl (24px) - semibold  
- Section Headers: xl (20px) - semibold
- Card Titles: lg (18px) - medium
- Body Text: base (16px) - regular
- Small Labels: sm (14px) - medium
- Micro Text (timestamps): xs (12px) - regular

**Hierarchy Rules:**
- Dashboard title and credential count: Display size
- Category headers and modal titles: Page title size
- Credential website names: Card title size
- Usernames, passwords, notes: Body size
- Status indicators and timestamps: Small/micro sizes

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Micro spacing (icons, badges): 2
- Component padding: 4, 6
- Card/section spacing: 8, 12
- Major layout gaps: 16, 24

**Grid Structure:**

**Authentication Pages (Login/Register):**
- Centered card layout: max-w-md, centered both axes
- Vertical stack with gap-6 for form elements
- Single column, full-width inputs

**Main Dashboard:**
- Two-column layout: Fixed sidebar (280px) + Flexible main content
- Sidebar: Navigation, categories, quick actions - vertical stack with gap-2
- Main content area: max-w-7xl with responsive padding (px-6 lg:px-12, py-8)

**Vault Grid:**
- Responsive grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 with gap-6
- Each credential card: Full width within grid cell
- List view alternative: Single column with gap-4

**Modals/Overlays:**
- Centered overlay: max-w-2xl for add/edit credential forms
- Chatbot sidebar: Fixed right, w-96, full-height slide-in panel
- Breach check results: max-w-lg centered modal

---

## Component Library

### 1. Authentication Components

**Master Password Input:**
- Large input field with integrated strength meter below
- Real-time strength indicator (4-segment bar)
- Toggle visibility icon (Heroicons eye/eye-slash) positioned right
- Helper text showing requirements beneath

**Login Card:**
- Vault icon header (128px, centered)
- Title + subtitle stack
- Password input with visibility toggle
- Primary action button (full-width)
- Biometric/alternative login hints (small text)

### 2. Dashboard Navigation

**Sidebar:**
- App logo/title at top (with lock icon)
- Search bar (rounded, subtle)
- Category list (icon + label, gap-2 stack)
- Active state: Distinct treatment (highlighted)
- Bottom section: Settings, Theme toggle, Logout

**Top Bar (Main Area):**
- Breadcrumb/current view title (left)
- Action buttons row (right): Add credential, Password generator, Export
- Profile/settings dropdown (far right)

### 3. Credential Cards

**Card Structure:**
- Website favicon (32px) + Website name header
- Username/email (truncated with ellipsis)
- Password field (masked dots with reveal + copy icons)
- Category badge (small pill)
- Timestamp (small, muted)
- Actions row: Edit, Delete, Copy all (icon buttons)
- Hover state: Elevated shadow, highlighted border

**Password Strength Indicator:**
- Always visible when password is shown
- 4-segment horizontal bar or circular indicator
- Labels: Weak, Fair, Good, Strong
- Positioned directly below password field in all contexts

### 4. Add/Edit Credential Modal

**Layout:**
- Modal header: Title + Close button
- Form section with vertical stack (gap-6):
  - Website/Service name input
  - Username/Email input  
  - Password input WITH integrated strength meter + generator button
  - Category dropdown
  - Notes textarea (optional but visible)
  - Tags input (chip-style)
- Footer: Cancel + Save buttons (aligned right)

**Password Generator Section:**
- Collapsible panel or dedicated modal
- Generated password display (large, monospace) with copy button
- Settings sliders/toggles in grid-cols-2:
  - Length slider (8-64 characters)
  - Include uppercase toggle
  - Include numbers toggle  
  - Include symbols toggle
- Regenerate button

### 5. AI Chatbot

**Chatbot Panel (Slide-in Sidebar):**
- Header: AI Assistant title + minimize/close
- Message thread area (scrollable)
- User messages: Right-aligned bubbles
- AI responses: Left-aligned bubbles with assistant icon
- Input bar at bottom: Text input + send button
- Quick action chips: "Check breach", "Generate password", "Search credentials"

**Message Bubbles:**
- Rounded containers with padding-4
- Timestamp (micro text)
- Action buttons within AI responses (copy, apply suggestion)

### 6. Breach Checker Interface

**Trigger Points:**
- Dedicated "Check for Breaches" button in top bar
- Auto-check prompt when adding/editing credentials
- Badge/warning indicator on credentials found in breaches

**Results Display:**
- Modal or inline alert panel
- Status indicator: Safe (checkmark icon) or Compromised (warning icon)
- For breached items:
  - Breach name and date
  - Severity indicator
  - Recommended action (change password CTA)
  - Link to breach details

### 7. Password Strength System

**Implementation Across All Contexts:**
- Login page: Below master password
- Registration: Below new master password
- Add credential: Below password input
- Edit credential: Below password input  
- Password generator: Below generated password

**Visual Treatment:**
- Segmented bar (4 segments) or progress-style meter
- Segment states filled based on score
- Text label showing strength level
- Dynamic updates as user types
- Consistent positioning (directly below input, gap-2)

### 8. Additional Components

**Category Filters:**
- Horizontal scrollable pill buttons
- Icons (Heroicons) + labels: Social, Work, Finance, Email, Gaming, Shopping, Personal, Favorites
- Active filter: Distinct visual state
- "Recently Added" and "All" options

**Settings Panel:**
- Two-column grid for settings groups
- Toggle switches for: Auto-logout, Cloud sync, Breach alerts
- Slider for auto-logout duration
- Export/Import section with encrypted JSON options
- Theme toggle (sun/moon icon switch)
- Master password change (separate modal)

**Data Display:**
- Empty states: Large icon + message + CTA for adding first credential
- Loading states: Skeleton cards or spinner with message
- Success/error toasts: Top-right corner, auto-dismiss

---

## Interaction Patterns

**Form Validation:**
- Real-time for password strength
- On blur for required fields
- Inline error messages (small, red text below input)

**Copy to Clipboard:**
- Icon button with copy icon (Heroicons clipboard)
- Confirmation toast: "Copied to clipboard"
- Brief highlight animation on button

**Auto-Logout:**
- Warning modal 1 minute before logout
- Countdown timer shown
- "Extend Session" button

**Search:**
- Live filtering as user types
- Highlights matching text in results
- "No results" empty state with clear search suggestion

---

## Responsive Behavior

**Desktop (1024px+):** Full sidebar + grid layout  
**Tablet (768-1023px):** Collapsible sidebar + 2-column grid  
**Mobile (<768px):** Bottom navigation bar + single column + hamburger menu for categories

---

## Accessibility

- All password inputs include aria-labels
- Strength meters have aria-live announcements
- Focus visible states on all interactive elements
- Color is never the only indicator (icons + text with strength meters)
- Keyboard navigation throughout
- Screen reader announcements for clipboard actions
- Minimum touch target: 44px for mobile

---

## Icon Library

**Selected:** Heroicons (via CDN)  
**Key Icons:** Lock, Eye/Eye-slash, Clipboard, Shield, Search, Cog, Plus, Trash, Pencil, Star, Category icons (briefcase, shopping-bag, device-mobile, etc.)

---

## Images

**No large hero images required.** This is a utility application focused on functionality.

**Asset Usage:**
- Website favicons: Fetched dynamically via Google Favicon API or placeholder icon
- Chatbot assistant: Small AI avatar icon (32px)
- Empty state illustrations: Simple icon-based graphics, not photographs
- Lock/vault icon: Used in authentication pages (SVG, 128px)