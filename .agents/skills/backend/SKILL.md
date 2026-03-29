---
name: backend
description: Backend development standards and enforcement rules
---

## Mandatory Rules

- MUST follow MVC or service-controller pattern
- Controllers must NOT contain business logic
- Business logic must be in services
- Use structured error handling (AppError(message, statusCode))
- Always validate input before processing
- API responses must follow consistent structure:
  {
  success: boolean,
  data: any,
  error: string | null
  }

## Security

- NEVER trust client input
- Always sanitize inputs
- Avoid exposing internal errors

## API Design

- Use REST conventions
- Proper HTTP methods (GET, POST, PUT, DELETE)
- Use meaningful route names

## Disallowed

- ❌ Mixing UI logic with backend
- ❌ Writing frontend code
- ❌ Skipping validation

## Enforcement

If task involves UI or styling → REJECT and suggest Frontend agent
If task involves testing → DELEGATE to Testing agent
