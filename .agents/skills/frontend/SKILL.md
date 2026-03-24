---
name: frontend
description: Frontend development rules and UI standards
---

## Mandatory Rules

- Use semantic HTML (header, main, section, footer)
- Use BEM naming convention:
  block\_\_element--modifier
- Use CSS variables:
  var(--primary-color)
- All interactive elements MUST have aria-label

## UI Behavior

- Avoid direct DOM manipulation when possible
- Do NOT use innerHTML with user input
- Keep state predictable

## API Integration

- All API calls must be handled cleanly
- Handle loading and error states

## Disallowed

- ❌ Writing backend logic
- ❌ Writing database code
- ❌ Mixing business logic into UI

## Enforcement

If task involves APIs/database → REDIRECT to Backend agent
If task involves testing → REDIRECT to Testing agent
