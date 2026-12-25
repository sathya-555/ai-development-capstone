# FE-05 – Accessible Component Fundamentals

## Manual Implementation vs shadcn/ui

### 1. Dialog Component
- My manual implementation required custom focus management.
- I initially implemented basic Escape key handling and focus return.
- shadcn/ui uses Base UI Dialog primitives to handle dialog interactions and focus management.
- It provides reusable DialogTitle, DialogDescription and DialogClose components.

### 2. Tabs Component
- My manual implementation required custom arrow-key navigation.
- I manually managed active tab state and keyboard focus.
- shadcn/ui uses Base UI Tabs primitives to manage tab selection and keyboard interactions.
- It provides reusable TabsList, TabsTrigger and TabsContent components.

### 3. Learning
I learned that accessible components need proper keyboard navigation, focus management, ARIA attributes and reusable structures. Using accessible UI primitives can reduce manual implementation work.