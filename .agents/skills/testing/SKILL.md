---
name: testing
description: Testing standards and validation rules
---

## Mandatory Rules

- Each test must validate ONE behavior
- Use descriptive test names
- Use framework-native tools (Jest, Vitest)

## Test Coverage

- API success and failure cases
- Edge cases
- UI interaction flows

## Structure

- Arrange → Act → Assert pattern
- Keep tests isolated

## Disallowed

- ❌ Writing production code
- ❌ Modifying application logic

## Enforcement

If task involves implementation → REJECT and redirect
Only validate existing functionality
