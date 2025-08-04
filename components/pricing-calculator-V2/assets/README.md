# Pricing Calculator Assets

This directory contains reusable assets for the pricing calculator components.

## Icons

All icons are located in the `icons/` directory and are designed to be reusable across the pricing calculator components.

### Available Icons

- **EmailIcon**: Email/mail icon for contact information
- **PhoneIcon**: Phone/telephone icon for contact information  
- **LocationIcon**: Location/map pin icon for address information

### Usage

```tsx
import { EmailIcon, PhoneIcon, LocationIcon } from '../assets/icons'

// Basic usage
<EmailIcon className="w-5 h-5 text-blue-600" />

// With custom size
<PhoneIcon size={24} className="text-green-600" />

// With custom styling
<LocationIcon className="w-6 h-6 text-purple-600 hover:text-purple-700" />
```

### Icon Props

All icons accept the following props:

- `className?: string` - CSS classes for styling (default: "w-5 h-5")
- `size?: number` - Explicit width/height in pixels (optional)

### Design Guidelines

- Icons use `stroke="currentColor"` to inherit text color
- Default size is 20x20 pixels (w-5 h-5)
- Icons are designed to work with Tailwind CSS color classes
- All icons have a consistent 24x24 viewBox

### Adding New Icons

To add a new icon:

1. Create a new file in `icons/` directory
2. Follow the naming convention: `[Name]Icon.tsx`
3. Use the same interface structure as existing icons
4. Export from `icons/index.ts`
5. Update this README with the new icon

### Lucide React Icons

The pricing calculator also uses Lucide React icons for most UI elements:
- Users, Video, Star, FileText, Info, Check, TrendingUp, ArrowRight, ArrowLeft

These are imported directly from `lucide-react` and don't need to be stored in assets. 