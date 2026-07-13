# Sign Kelli's Yearbook - PRD

A collaborative farewell card web app disguised as a nostalgic 2004 high school yearbook where visitors can leave signed entries with photos and heartfelt goodbye messages for Kelli.

**Experience Qualities**:
1. **Nostalgic** - Immerse users in authentic early-2000s yearbook aesthetics with glossy gradients, glitter effects, and period-appropriate typography that triggers warm memories of high school farewells
2. **Heartfelt** - Create an emotional connection through personalized messages and photos that feel like genuine handwritten yearbook signatures, making Kelli's goodbye memorable
3. **Playful** - Embrace the campy fun of Y2K design with sparkles, lens flares, and over-the-top effects that don't take themselves too seriously

**Complexity Level**: Complex Application (advanced functionality with multiple views)
- Multiple distinct views (cover, signing flow with photo editor, yearbook gallery)
- Advanced photo manipulation features (crop, scale, rotate, reposition)
- Persistent storage of user-generated content with images
- Export functionality for keepsake generation

## Essential Features

### Yearbook Cover Landing Page
- **Functionality**: Presents the yearbook cover with navigation options
- **Purpose**: Sets the nostalgic tone and provides clear entry points for signing or viewing
- **Trigger**: Initial app load
- **Progression**: App loads → Animated yearbook cover appears with glitter effects → Two prominent CTAs: "Add Your Signature" and "Read the Yearbook" → User chooses action
- **Success criteria**: Users immediately understand the concept and can navigate to either signing or viewing mode

### Photo Upload & Editing
- **Functionality**: Full-featured image editor for yearbook photos
- **Purpose**: Allows signers to perfectly frame their photo for their yearbook entry
- **Trigger**: User clicks "Add Your Signature" and begins creating their entry
- **Progression**: Upload prompt appears → Drag-drop or file select → Photo loads → Editing controls reveal (scale slider 25-200%, drag-to-reposition, preset crops, rotate buttons) → Live preview updates in real-time → User confirms
- **Success criteria**: Users can upload any photo format and adjust it to look perfect in the yearbook frame with intuitive controls

### Signature Entry Form
- **Functionality**: Collects signer information and their farewell message
- **Purpose**: Captures the personal goodbye message in classic yearbook style
- **Trigger**: After photo is ready, form fields appear
- **Progression**: Name field focused → User enters name → Message textarea expands → Optional fields (nickname, superlative, quote) available → Theme color picker displayed → User fills desired fields → Submit button activates
- **Success criteria**: Forms feel natural to fill out, message area encourages heartfelt notes, optional fields add personality without being required

### Yearbook Gallery Viewer
- **Functionality**: Displays all signed entries in a scrollable yearbook layout
- **Purpose**: Shows Kelli all the signatures in a cohesive, beautiful collection
- **Trigger**: User clicks "Read the Yearbook" from cover or after signing
- **Progression**: Gallery loads → Entries appear as yearbook pages → User scrolls through → Hover effects add sparkles → Counter shows total signatures → Each entry can be viewed in detail
- **Success criteria**: All entries are beautifully displayed, scrolling feels smooth, the collection feels like a real yearbook

### Entry Persistence & Display
- **Functionality**: Stores all yearbook entries with photos and retrieves them
- **Purpose**: Ensures the yearbook grows over time and Kelli can revisit it
- **Trigger**: User submits their signature
- **Progression**: Form submitted → Photo and data saved to KV store → Success animation plays → New entry appears in yearbook → Counter increments
- **Success criteria**: No entries are lost, photos display correctly, yearbook can be reopened anytime with all signatures intact

### Download Keepsakes
- **Functionality**: Export individual entries or full yearbook as images
- **Purpose**: Gives Kelli shareable, saveable mementos
- **Trigger**: User clicks download button on an entry or the full yearbook
- **Progression**: Download button clicked → Canvas/HTML-to-image generation → Download prompt appears → PNG file saved
- **Success criteria**: Downloads work on all devices, exported images maintain the yearbook aesthetic

## Edge Case Handling
- **No Entries Yet**: Display encouraging empty state with "Be the first to sign!" message and animated sparkles
- **Large Photo Uploads**: Compress images client-side to prevent storage issues, max 2MB after compression
- **Missing Required Fields**: Disable submit with inline validation hints, highlight required fields
- **Duplicate Names**: Allow duplicates but show timestamp to differentiate entries
- **Offensive Content**: Include disclaimer about respectful messages, no active moderation but organizer can review
- **Mobile Photo Upload**: Support camera capture on mobile devices in addition to file picker
- **Very Long Messages**: Set character limit (500 chars) with counter, allow scrolling in preview
- **Failed Uploads**: Show retry button with error message, don't lose form data

## Design Direction
The design should evoke intense 2004 yearbook nostalgia — think metallic gradients, lens flares, Comic Sans mixed with Brush Script, and unrestrained use of glitter and sparkles. It should feel like opening an actual high school yearbook from the early 2000s: glossy, colorful, emotionally earnest, and delightfully campy. The warmth comes from the personal messages and photos that make this feel like a real collaborative goodbye gift.

## Color Selection
Embrace early-2000s maximalism with bold, saturated, metallic colors and gradients.

- **Primary Color**: Metallic Blue `oklch(0.55 0.15 250)` - Glossy prom-night blue that anchors the yearbook theme, communicates nostalgia and school colors
- **Secondary Colors**: 
  - Hot Pink `oklch(0.65 0.25 350)` - Y2K accent color for highlights and decorative elements
  - Silver/Chrome `oklch(0.85 0.02 270)` - Metallic sheen for borders and frames
  - Sunset Orange `oklch(0.70 0.18 50)` - Warm, energetic color for CTAs and happy moments
  - Purple Haze `oklch(0.60 0.20 300)` - Dreamy supplementary color for variety
- **Accent Color**: Glitter Gold `oklch(0.75 0.15 80)` - Sparkly highlight for buttons, stars, and special emphasis
- **Foreground/Background Pairings**:
  - Background (White) `oklch(0.98 0 0)`: Dark text `oklch(0.25 0.02 270)` - Ratio 13.2:1 ✓
  - Metallic Blue `oklch(0.55 0.15 250)`: White text `oklch(0.98 0 0)` - Ratio 5.1:1 ✓
  - Hot Pink `oklch(0.65 0.25 350)`: White text `oklch(0.98 0 0)` - Ratio 4.6:1 ✓
  - Glitter Gold `oklch(0.75 0.15 80)`: Dark text `oklch(0.25 0.02 270)` - Ratio 5.8:1 ✓

## Font Selection
Mix playful, nostalgic early-2000s fonts that would have been everywhere in actual yearbooks: bold display fonts for headers, script fonts for signatures, and readable fonts for body text.

- **Typographic Hierarchy**:
  - H1 (App Title "Kelli's Yearbook"): Pacifico Bold/48px/tight tracking/-1px - Flowing script for main branding
  - H2 (Section Headers): Fredoka Bold/32px/normal tracking - Rounded, friendly display font
  - H3 (Entry Names): Righteous Regular/24px/wide tracking/0.5px - Bold, impactful for signer names
  - Body (Messages): Patrick Hand Regular/16px/relaxed leading (1.6) - Handwritten feel for farewell notes
  - Labels (Form Fields): Fredoka Medium/14px/normal - Clear and playful for UI
  - Captions (Superlatives, Quotes): Patrick Hand Regular/14px/italic - Casual handwritten style

## Animations
Animations should feel celebratory and nostalgic — sparkles that twinkle, gentle page-turn effects, and satisfying micro-interactions that make signing feel special. Balance subtle functionality (form focus states, smooth transitions) with moments of delight (sparkle bursts on submission, glitter trails on hover). Keep animations snappy (200-300ms) but add occasional flourishes (sparkle effects, success celebrations) that embrace the campy fun.

## Component Selection

### Components
- **Card**: Yearbook entry display with metallic borders and drop shadows
- **Button**: Primary CTAs with gradient backgrounds and hover glow effects
- **Input/Textarea**: Form fields with focus states and validation
- **Label**: Clear field labels with optional badges
- **Dialog**: Photo upload and editing modal with split-screen layout
- **Slider**: Photo scale control with live preview
- **Select**: Preset crop dropdown and theme color picker
- **Scroll Area**: Smooth yearbook gallery scrolling
- **Separator**: Decorative dividers between sections
- **Badge**: Superlatives and optional field tags
- **Hover Card**: Preview additional entry details on hover
- **Sonner Toast**: Success confirmations with sparkle icons

### Customizations
- **Yearbook Frame Component**: Custom photo frame with beveled edges, drop shadows, and decorative corners
- **Glitter Effect Component**: Animated sparkle overlays using CSS animations and particle effects
- **Gradient Backgrounds**: Multi-stop metallic gradients with noise textures
- **Signature Text Display**: Custom component that renders messages in handwritten font with realistic pen variation
- **Page Counter**: Running tally with animated number increments
- **Download Button**: Custom export functionality using html-to-image

### States
- **Buttons**: Default (gradient), Hover (glow + scale), Active (press down), Disabled (desaturated)
- **Photo Editor**: Uploading (spinner), Editing (active controls), Saving (processing overlay)
- **Form Inputs**: Default (bordered), Focus (glowing border + shadow), Error (red border + shake), Success (green border + checkmark)
- **Gallery Cards**: Default (flat), Hover (lift + sparkles), Loading (skeleton with shimmer)

### Icon Selection
- **Upload**: UploadSimple for photo upload area
- **Camera**: Camera for mobile camera capture option
- **Rotate**: ArrowClockwise/ArrowCounterClockwise for image rotation
- **Crop**: Crop for preset crop options
- **Download**: DownloadSimple for export buttons
- **Star/Sparkle**: Star/Sparkle for decorative accents throughout
- **Heart**: Heart for favorite/featured entries
- **Plus**: Plus for "Add Signature" CTA
- **Book**: BookOpen for "Read Yearbook" button
- **Check**: Check for form validation success
- **X**: X for close/cancel actions
- **ArrowLeft**: ArrowLeft for back navigation

### Spacing
- **Container padding**: px-6 md:px-12 (24px/48px)
- **Section gaps**: gap-8 md:gap-12 (32px/48px)
- **Card padding**: p-6 md:p-8 (24px/32px)
- **Form field spacing**: gap-4 (16px)
- **Button padding**: px-6 py-3 (24px/12px)
- **Tight groups**: gap-2 (8px)
- **Gallery grid**: grid gap-6 md:gap-8 (24px/32px)

### Mobile
- **Cover Page**: Stack vertically, full-width CTAs, reduce decorative elements
- **Signing Flow**: Stack photo preview above editing controls, expand form to full width
- **Photo Editor**: Touch-optimized drag handles, larger slider controls
- **Gallery**: Single column card layout with full-width entries
- **Navigation**: Sticky header with back button, bottom CTA bar
- **Forms**: Larger touch targets (min 44px), floating labels, full-width inputs
- **Downloads**: Native share sheet integration on mobile devices
