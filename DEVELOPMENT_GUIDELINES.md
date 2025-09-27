# Development Guidelines for Stansted News Website

## Overview
This document outlines best practices and guidelines to maintain code quality, prevent TypeScript errors, and ensure smooth development workflow for the Stansted News website.

## TypeScript Best Practices

### 1. Always Define Interfaces
Create proper TypeScript interfaces for all data structures, especially when passing data between components.

```typescript
// ✅ Good - Define interface first
interface Publication {
  id: number;
  title: string;
  category: string;
  features: string[];
}

// ❌ Bad - Using any or implicit types
const publication: any = { ... };
```

### 2. Component Props Typing
Always type component props properly, including optional props and event handlers.

```typescript
// ✅ Good - Properly typed props
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string; // Optional prop
}

const Modal = ({ isOpen, onClose, children, className = '' }: ModalProps) => {
  // Component logic
};

// ❌ Bad - Untyped props
const Modal = ({ isOpen, onClose, children, className }) => {
  // Component logic
};
```

### 3. Event Handler Typing
Always type event handlers properly to avoid implicit `any` errors.

```typescript
// ✅ Good - Properly typed event handlers
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  // Handle form submission
};

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  // Handle input change
};

// ❌ Bad - Untyped event parameters
const handleSubmit = (e) => { // TypeScript error!
  e.preventDefault();
};
```

### 4. Array Methods Typing
Type parameters in array method callbacks (map, filter, etc.).

```typescript
// ✅ Good - Typed parameters
items.map((item: string, index: number) => (
  <li key={index}>{item}</li>
));

// ❌ Bad - Untyped parameters
items.map((item, index) => ( // TypeScript error!
  <li key={index}>{item}</li>
));
```

### 5. State Management
Use proper typing for React state, especially when state can be null or undefined.

```typescript
// ✅ Good - Proper state typing
const [selectedItem, setSelectedItem] = useState<Item | null>(null);

// ❌ Bad - Implicit typing
const [selectedItem, setSelectedItem] = useState(null);
```

## Component Architecture Guidelines

### 1. Reusable Components
When creating reusable components, ensure they support all necessary props.

```typescript
// ✅ Good - Flexible component interface
interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'small' | 'medium' | 'large';
  onClick?: () => void; // Support for click handlers
}

// ❌ Bad - Rigid component that can't be extended
interface CardProps {
  children: React.ReactNode;
  // Missing common props like onClick, className variations
}
```

### 2. Modal Components
Modal components should handle null states gracefully.

```typescript
// ✅ Good - Handle null data properly
interface ModalProps {
  data: DataType | null; // Allow null
  onClose: () => void;
}

const Modal = ({ data, onClose }: ModalProps) => {
  if (!data) return null; // Handle null case
  
  return (
    // Modal content
  );
};
```

### 3. Form Handling
Always type form data and handlers properly.

```typescript
// ✅ Good - Typed form handling
interface FormData {
  name: string;
  email: string;
  message: string;
}

const [formData, setFormData] = useState<FormData>({
  name: '',
  email: '',
  message: ''
});

const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};
```

## Build and Development Workflow

### 1. Pre-commit Checks
Always run these commands before committing:

```bash
# Type checking
npx tsc --noEmit

# Linting (if configured)
npm run lint

# Build check
npm run build
```

### 2. Handling .next Directory Issues
If you encounter permission errors with the `.next` directory:

```bash
# Option 1: Delete via Finder (recommended)
# Navigate to project folder and delete .next folder manually

# Option 2: Terminal (if you have permissions)
rm -rf .next
npm run build
```

### 3. Environment Setup
Ensure your development environment is properly configured:

- Node.js version compatibility
- TypeScript strict mode enabled
- ESLint configured for TypeScript
- IDE TypeScript support enabled

## File Organization

### 1. Interface Definitions
Keep interfaces close to where they're used or in shared type files.

```typescript
// ✅ Good - Interfaces at the top of the file
interface User {
  id: number;
  name: string;
  email: string;
}

interface UserModalProps {
  user: User | null;
  onClose: () => void;
}

export default function UserComponent() {
  // Component logic
}
```

### 2. Import Organization
Organize imports logically:

```typescript
// ✅ Good - Organized imports
// React imports first
import React, { useState } from 'react';

// Next.js imports
import Image from 'next/image';
import { usePathname } from 'next/navigation';

// Local component imports
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
```

## Error Prevention Strategies

### 1. Strict TypeScript Configuration
Ensure `tsconfig.json` has strict settings:

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noImplicitReturns": true
  }
}
```

### 2. IDE Configuration
Configure your IDE for TypeScript support:
- Enable TypeScript error highlighting
- Set up auto-import suggestions
- Configure formatting rules

### 3. Regular Type Checking
Run type checking regularly during development:

```bash
# Watch mode for continuous type checking
npx tsc --noEmit --watch
```

## Common Pitfalls and Solutions

### 1. Implicit Any Types
**Problem:** Function parameters without types
**Solution:** Always explicitly type parameters

```typescript
// ❌ Problem
const handleClick = (item) => { ... }

// ✅ Solution
const handleClick = (item: ItemType) => { ... }
```

### 2. Null/Undefined State
**Problem:** Components receiving null props
**Solution:** Handle null cases in prop types and component logic

```typescript
// ❌ Problem
interface Props {
  data: DataType; // Doesn't allow null
}

// ✅ Solution
interface Props {
  data: DataType | null; // Allows null
}

const Component = ({ data }: Props) => {
  if (!data) return null; // Handle null case
  return <div>{data.property}</div>;
};
```

### 3. Event Handler Types
**Problem:** Untyped event handlers
**Solution:** Use proper React event types

```typescript
// ❌ Problem
const handleSubmit = (e) => { ... }

// ✅ Solution
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => { ... }
```

## Testing Guidelines

### 1. Type Safety in Tests
Ensure test data matches production interfaces:

```typescript
// ✅ Good - Use actual interfaces in tests
const mockUser: User = {
  id: 1,
  name: 'Test User',
  email: 'test@example.com'
};
```

### 2. Component Testing
Test components with proper TypeScript support:

```typescript
// ✅ Good - Properly typed test props
render(<UserModal user={mockUser} onClose={mockOnClose} />);
```

## Maintenance Guidelines

### 1. Regular Dependency Updates
Keep dependencies updated to avoid compatibility issues:

```bash
npm update
npm audit fix
```

### 2. Code Reviews
During code reviews, check for:
- Proper TypeScript typing
- Handling of null/undefined states
- Event handler typing
- Interface completeness

### 3. Documentation
Keep this document updated when:
- Adding new patterns or conventions
- Discovering new common issues
- Updating development workflow

## Conclusion

Following these guidelines will help maintain code quality, prevent TypeScript errors, and ensure a smooth development experience. Always prioritize type safety and clear component interfaces to build robust, maintainable applications.

For questions or updates to these guidelines, please discuss with the development team and update this document accordingly.