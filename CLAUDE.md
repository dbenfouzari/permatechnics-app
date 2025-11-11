# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React + TypeScript + Vite application using functional programming patterns inspired by Rust and other FP languages. The project emphasizes type-safety and railway-oriented programming through custom utility types.

## 📚 Documentation & External Libraries (CRITICAL)

**When working with external libraries and tools, ALWAYS use Context7 MCP to access up-to-date documentation.**

### Using Context7 MCP

Claude Code has access to the Context7 MCP server which provides real-time documentation for external libraries. Use it systematically:

1. **For shadcn/ui components**: Always fetch latest component documentation before implementing or modifying UI components
2. **For Tailwind CSS**: Retrieve current class names, utilities, and best practices
3. **For any external library**: Get up-to-date API references and usage examples

### Workflow with Context7

1. Use `mcp__context7__resolve-library-id` to find the Context7 library ID
2. Use `mcp__context7__get-library-docs` to fetch relevant documentation
3. Implement based on the most current documentation, not outdated knowledge

### Examples of when to use Context7

- Adding a new shadcn/ui component
- Implementing Tailwind utility classes
- Integrating third-party libraries (React Query, Zod, etc.)
- Checking latest API changes or deprecations

**❌ NEVER rely solely on cached knowledge for external libraries**
**✅ ALWAYS fetch documentation through Context7 MCP**

## ⚡ Feature Implementation System (CRITICAL)

**When the user requests a new feature, follow this parallel execution workflow for maximum efficiency.**

### Priority Rules

1. **IMMEDIATE EXECUTION**: Launch parallel Tasks immediately upon feature requests
2. **NO UNNECESSARY CLARIFICATION**: Skip asking for implementation details unless absolutely critical to understanding requirements
3. **PARALLEL BY DEFAULT**: Always use the 7-parallel-Task method for efficiency
4. **MINIMAL CHANGES**: Make minimal changes to existing patterns and structures
5. **PRESERVE CONVENTIONS**: Maintain existing naming conventions and file organization

### Parallel Feature Implementation Workflow

When implementing a feature, launch **7 parallel Tasks** to handle different aspects simultaneously:

1. **Task 1 - Components**: Create main component files
2. **Task 2 - Styles**: Create component styles/CSS
3. **Task 3 - Tests**: Create test files following TDD principles
4. **Task 4 - Types**: Create type definitions and interfaces
5. **Task 5 - Hooks**: Create custom hooks/utilities
6. **Task 6 - Integration**: Update routing, imports, exports
7. **Task 7 - Configuration**: Update package.json, documentation, configuration files
8. **Final Step - Review**: Coordinate integration, run tests, verify build, check for conflicts

### Context Optimization Rules

- Strip out all comments when reading code files for analysis
- Each task handles ONLY specified files or file types
- Task 7 combines small config/doc updates to prevent over-splitting
- Use Context7 MCP for external library documentation

### Implementation Guidelines

**CRITICAL - Preserve Existing Patterns:**
- Follow the project's established architecture and component patterns
- Use existing utility functions (from `src/libs/std/`) and avoid duplicating functionality
- Respect the layer boundaries defined in Clean Architecture
- Maintain consistency with existing code style and conventions

Example workflow:
```
User: "Add a user profile page with edit capabilities"
Claude: [Launches 7 parallel Tasks immediately]
- Task 1: Create ProfilePage component
- Task 2: Create profile.css styles
- Task 3: Create ProfilePage.test.ts
- Task 4: Create profile.types.ts
- Task 5: Create useProfileEdit hook
- Task 6: Add route to router config
- Task 7: Update docs and dependencies if needed
[Then coordinates and validates]
```

## 🏛️ Architecture Principles (CRITICAL)

**This project MUST follow Domain-Driven Design (DDD) and Clean Architecture principles at all costs. This is non-negotiable.**

### Core Architectural Requirements

1. **Domain-Driven Design (DDD)**
   - Organize code around business domains and bounded contexts
   - Use ubiquitous language from the domain in code
   - Separate domain logic from infrastructure concerns
   - Domain entities should be pure and framework-agnostic

2. **Clean Architecture Layers** (within each bounded context)
   - **Domain Layer** (innermost): Entities, Value Objects, Domain Services
     - **USE OBJECT-ORIENTED PROGRAMMING (OOP)** - Classes, not pure functions
     - No dependencies on outer layers
     - Pure business logic only
     - Framework-agnostic
     - Rich domain entities with behavior (NOT anemic data holders)
   - **Application Layer**: Use Cases, Application Services
     - Orchestrates domain logic
     - Defines interfaces (ports) for infrastructure
     - No framework dependencies
   - **Infrastructure Layer**: Implementations of ports, external services
     - API clients, database repositories, external services
     - Framework-specific code lives here
   - **Presentation Layer** (outermost): UI components, controllers
     - React components, state management
     - Depends on application layer through interfaces

3. **Dependency Inversion Principle (CRITICAL)**
   - **Always depend on abstractions, never on concretions**
   - Define interfaces/ports in the application layer
   - Implement adapters in the infrastructure layer
   - Use dependency injection to wire implementations
   - Example:
     ```typescript
     // ✅ CORRECT: Application layer defines interface
     export interface UserRepository {
       findById(id: string): Promise<Option.Option<User>>;
     }

     // ✅ CORRECT: Infrastructure implements interface
     export class HttpUserRepository implements UserRepository {
       async findById(id: string): Promise<Option.Option<User>> {
         // HTTP implementation
       }
     }

     // ❌ WRONG: Direct dependency on concrete implementation
     import { HttpUserRepository } from '@/infrastructure';
     ```

4. **Dependency Injection**
   - Use constructor injection or functional dependency injection
   - Never instantiate dependencies inside use cases or domain logic
   - Provide dependencies from the composition root
   - Keep dependencies explicit in function signatures

### Directory Structure Guidelines

**CRITICAL: Use Bounded Context Organization**

This project follows **bounded context** organization, NOT layered architecture at the root level:

```
src/
├── modules/                      # Business modules (bounded contexts)
│   └── {module-name}/            # e.g., data-sheets, invoicing, inventory
│       ├── domain/               # Domain layer (pure business logic)
│       │   ├── entities/         # Rich domain entities (OOP classes)
│       │   ├── value-objects/    # Immutable value objects
│       │   ├── services/         # Domain services
│       │   └── errors/           # Domain-specific errors (TaggedError)
│       ├── application/          # Application layer
│       │   ├── use-cases/        # Application use cases
│       │   └── ports/            # Interfaces for infrastructure
│       ├── infrastructure/       # Infrastructure layer
│       │   ├── http/             # HTTP clients, API adapters
│       │   ├── repositories/     # Data persistence implementations
│       │   └── services/         # Third-party service integrations
│       └── presentation/         # Presentation layer
│           ├── components/       # React components
│           ├── pages/            # Page components
│           └── hooks/            # React hooks
├── libs/                         # Shared utilities (std, etc.)
└── components/                   # Shared UI components (shadcn/ui)
```

### Bounded Context Rules

1. **One module per business domain**: Each bounded context is a complete vertical slice
2. **Avoid cross-module dependencies**: Modules should be as independent as possible
3. **Shared code goes in libs/**: Utilities like Result, Option, pipe belong in `src/libs/`
4. **Shared UI in components/**: Generic UI components (shadcn) go in `src/components/ui/`
5. **Module naming**: Use kebab-case (e.g., `data-sheets`, `order-management`)

### When Implementing New Features

1. **Start with the domain**: Define entities and business rules first
2. **Define use cases**: What are the application operations?
3. **Identify ports**: What external dependencies do you need? Define interfaces
4. **Implement adapters**: Create concrete implementations of ports
5. **Wire in presentation**: Connect UI to use cases through dependency injection
6. **NEVER bypass layers**: UI should never directly access infrastructure

### Red Flags to Avoid

❌ Components directly calling HTTP APIs
❌ Business logic in React components
❌ Domain entities depending on framework code
❌ Use cases instantiating their own dependencies
❌ Infrastructure code in the application layer
❌ Mixing concerns across layers
❌ Anemic domain entities (just getters/setters with no behavior)
❌ Throwing exceptions in domain logic (use `Result` instead)
❌ Hardcoded i18n strings in domain layer (use value only, translate in presentation)

## 🧪 Test-Driven Development (TDD) - MANDATORY

**This project follows Test-Driven Development practices. Writing tests first is the expected workflow.**

### TDD Workflow

The standard development cycle for this project is:

1. **User specifies tests** - Requirements are expressed as test cases
2. **Write failing tests** - Implement the tests (they should fail initially)
3. **Run tests** - Verify tests fail for the right reasons
4. **Implement minimum code** - Write just enough code to make tests pass
5. **Run tests again** - Verify tests now pass
6. **Refactor** - Improve code quality while keeping tests green
7. **Repeat** - Move to next test case

### Testing Principles

- **Red → Green → Refactor**: Always follow this cycle
- **Write the minimum**: Only implement what's needed to pass the current test
- **Test behavior, not implementation**: Focus on what the code does, not how
- **ONE ASSERTION PER TEST (CRITICAL)**: Each `it()` block MUST contain exactly ONE `expect()` call
  - ✅ GOOD: `it("should return true when variety is custom", () => { expect(variety.isCustom()).toBe(true); })`
  - ❌ BAD: Multiple expects in one test (creates ambiguity when test fails)
  - If you need multiple assertions, create separate `it()` blocks with descriptive names
  - This ensures precise test failure messages and clear test intent
- **Test at the right layer**:
  - Domain logic → Pure unit tests
  - Use cases → Test with mock ports
  - Infrastructure → Integration tests (when necessary)
  - Components → Test user interactions and rendering

### Test Organization

```
src/
├── domain/
│   ├── entities/
│   │   ├── User.ts
│   │   └── User.test.ts        # Unit tests for domain entities
│   └── services/
│       ├── UserService.ts
│       └── UserService.test.ts
├── application/
│   └── use-cases/
│       ├── CreateUser.ts
│       └── CreateUser.test.ts  # Use case tests with mocked ports
└── infrastructure/
    └── repositories/
        ├── HttpUserRepository.ts
        └── HttpUserRepository.test.ts  # Integration tests
```

### Testing with Result and Option

Since this project uses `Result` and `Option` types, tests should verify:

```typescript
// ✅ GOOD: Test Result success and failure cases
describe("UserService.validateEmail", () => {
  it("should return Success for valid email", () => {
    const result = UserService.validateEmail("user@example.com");
    expect(Result.isSuccess(result)).toBe(true);
    expect(Result.unwrap(result)).toEqual(validEmail);
  });

  it("should return Error for invalid email", () => {
    const result = UserService.validateEmail("invalid");
    expect(Result.isFailure(result)).toBe(true);
    expect(Result.unwrapError(result)).toEqual(expectedError);
  });
});
```

### Expected Workflow with Claude

When implementing a new feature:

1. **You (user) specify**: "Write tests for [feature description]"
2. **Claude writes**: Failing tests based on requirements
3. **You verify**: Tests are failing for the right reasons
4. **You instruct**: "Implement the minimum to make these tests pass"
5. **Claude implements**: Minimal working code
6. **You review**: Tests pass, code is clean
7. **Iterate**: Add more test cases, refactor as needed

## Development Commands

- `bun dev` - Start development server with HMR
- `bun run build` - Type check and build for production
- `bunx tsc -p tsconfig.app.json --noEmit` - Type check without emitting files (recommended for manual checks)
- `bun run lint` - Run Biome linter (check only)
- `bun run lint:fix` - Run Biome linter and auto-fix issues
- `bun run lint:fix:unsafe` - Run Biome linter with unsafe auto-fixes
- `bun run preview` - Preview production build
- `bun test` - Run all tests
- `bun test --watch` - Run tests in watch mode

## 🧹 Code Quality & Linting (CRITICAL)

The project uses **Biome** (not ESLint) for linting and formatting with strict rules.

### Biome Rules

- **No default exports** (except in specific override files like `vite.config.ts`, `*.stories.tsx`)
- Enforces explicit type annotations where appropriate
- Line width: 90 characters
- Indent: 2 spaces
- Uses semicolons and double quotes
- Tailwind CSS parser enabled for CSS files

### Biome Overrides

- Config files and Storybook files: default exports allowed
- `src/components/ui/**/*`: nested component definitions allowed (for shadcn/ui compatibility)

### Lint Enforcement Workflow

**CRITICAL: When lint issues need to be fixed, ALWAYS use the `lint-enforcer` sub-agent.**

- **DO NOT manually run `bun run lint:fix`** - let the agent handle this
- The agent will:
  1. Run linter diagnostics to identify issues
  2. Execute `lint:fix` to auto-fix issues
  3. Report any remaining issues that need manual intervention
  4. Ensure code meets project quality standards

**Usage:**
```
User: "Fix the linting issues"
Claude: [Uses Task tool with subagent_type: "lint-enforcer"]
```

**Trigger this agent proactively:**
- After writing or modifying code
- After completing a logical chunk of work
- Before committing changes
- When you notice code that doesn't meet linting standards

## Code Conventions

### Icon Imports

**All Lucide React icons MUST be imported with the `Icon` suffix.**

```typescript
// ✅ CORRECT
import { Building2Icon, HomeIcon, SettingsIcon } from "lucide-react";

// ❌ WRONG
import { Building2, Home, Settings } from "lucide-react";
```

This convention ensures consistency and makes it immediately clear that the import is an icon component.

### Package Manager

- Use **Bun** as the package manager and runtime
- Use `bunx` instead of `npx` for running packages
- Example: `bunx shadcn@latest add button`

## Architecture & Code Organization

### Standard Library (`src/libs/std/`)

The project includes a custom functional programming standard library with three core utilities:

1. **`Result<T, E>`** - Railway-oriented programming for error handling
   - `Result.succeed(value)` - Create success value
   - `Result.fail(error)` - Create error value
   - Methods: `map`, `mapError`, `andThen`, `match`, `unwrap`, `unwrapOr`, etc.
   - Supports async operations with `mapAsync`, `fromPromise`
   - Tagged error handling with `catchTag` and `catchTags`
   - Use this instead of throwing exceptions for expected errors

2. **`Option<T>`** - Represent optional values (Rust-inspired)
   - `Option.some(value)` - Create Some value
   - `Option.none` - Represent absence of value
   - Methods: `map`, `match`, `unwrap`, `unwrapOr`, `fromNullable`, etc.
   - Use this instead of `null` or `undefined` for explicit optionality

3. **`pipe` and `pipeAsync`** - Compose functions left-to-right
   - `pipe(value, fn1, fn2, fn3)` - Sync composition
   - `pipeAsync(promise, asyncFn1, asyncFn2)` - Async composition
   - Use for readable data transformation pipelines

### Import Aliases

- `@/*` maps to `src/*` (configured in both tsconfig and vite.config)
- Always use `@/` imports for internal modules

### UI Components

- Uses **shadcn/ui** components in `src/components/ui/`
- Tailwind CSS v4 with `@tailwindcss/vite` plugin
- Component utilities in `src/lib/utils.ts` (cn function for class merging)

## 🎯 Domain Layer Patterns (CRITICAL)

**The domain layer uses Object-Oriented Programming (OOP), while application/infrastructure layers can use functional patterns.**

### Domain Entities - OOP Rules

1. **Use Classes for Entities**: Domain entities MUST be classes with behavior
2. **Rich Domain Models**: Entities should contain business logic, not just data
3. **Immutability**: Operations return new instances rather than mutating state
4. **Result-based Validation**: Never throw exceptions, always return `Result`
5. **Private Constructors**: Use static factory methods (`create`, `createNew`)
6. **UUID v7 for IDs**: Use `uuid` package with v7 for entity identifiers
7. **Zod for Basic Validation**: Use Zod schemas for input validation
8. **TaggedError for Errors**: Domain errors extend `TaggedError` for type discrimination
9. **Co-located Errors**: Define errors in the same file as the entity/value object that uses them

### Domain Entity Example

```typescript
import { v7 as uuidv7, validate as validateUUID } from "uuid";
import { z } from "zod";
import { Result } from "@/libs/std/Result";
import { TaggedError } from "@/libs/std/TaggedError";

// Define domain errors
export class InvalidUserNameError extends TaggedError("InvalidUserName")<{
  message: string;
}> {}

// Define validation schema
const UserNameSchema = z.string().min(2).max(100);

export interface UserProps {
  id: string;
  name: string;
}

// Rich domain entity with behavior
export class User {
  readonly id: string;
  private readonly _name: string;

  private constructor(id: string, name: string) {
    this.id = id;
    this._name = name;
  }

  get name(): string {
    return this._name;
  }

  /**
   * Creates a User entity with an existing ID
   */
  static create(props: UserProps): Result.Result<User, InvalidUserNameError> {
    if (!validateUUID(props.id)) {
      return Result.fail(new InvalidUserNameError({
        message: "User ID must be a valid UUID v7"
      }));
    }

    const nameResult = UserNameSchema.safeParse(props.name);
    if (!nameResult.success) {
      return Result.fail(new InvalidUserNameError({
        message: nameResult.error.issues[0].message
      }));
    }

    return Result.succeed(new User(props.id, nameResult.data.trim()));
  }

  /**
   * Creates a new User entity with a generated UUID v7
   */
  static createNew(name: string): Result.Result<User, InvalidUserNameError> {
    return User.create({ id: uuidv7(), name });
  }

  /**
   * Domain behavior: rename user (immutable operation)
   */
  rename(newName: string): Result.Result<User, InvalidUserNameError> {
    const nameResult = UserNameSchema.safeParse(newName);
    if (!nameResult.success) {
      return Result.fail(new InvalidUserNameError({
        message: nameResult.error.issues[0].message
      }));
    }

    // Return new instance (immutable)
    return Result.succeed(new User(this.id, nameResult.data.trim()));
  }

  /**
   * Domain behavior: check if matches search query
   */
  matchesSearchQuery(query: string): boolean {
    return this._name.toLowerCase().includes(query.toLowerCase().trim());
  }

  /**
   * Domain behavior: entity comparison
   */
  isSameAs(other: User): boolean {
    return this.id === other.id;
  }

  /**
   * Serialization for persistence or API
   */
  toJSON(): UserProps {
    return {
      id: this.id,
      name: this._name,
    };
  }

  /**
   * Display representation (NO i18n, just data)
   */
  toDisplayName(): string {
    return this._name;
  }
}
```

### Value Objects - OOP Rules

Value objects represent domain concepts that are defined by their attributes, not identity:

```typescript
import { z } from "zod";
import { Result } from "@/libs/std/Result";
import { TaggedError } from "@/libs/std/TaggedError";

export class InvalidEmailError extends TaggedError("InvalidEmail")<{
  providedValue: string;
}> {}

const EmailSchema = z.string().email();

export class Email {
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
  }

  get value(): string {
    return this._value;
  }

  static create(value: string): Result.Result<Email, InvalidEmailError> {
    const result = EmailSchema.safeParse(value);
    if (!result.success) {
      return Result.fail(new InvalidEmailError({ providedValue: value }));
    }
    return Result.succeed(new Email(result.data.toLowerCase()));
  }

  equals(other: Email): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
```

### Domain Layer Anti-Patterns

❌ **Anemic Entities** - Just getters/setters with no behavior:
```typescript
// ❌ BAD: Anemic entity
class User {
  constructor(public id: string, public name: string) {}

  setName(name: string) { this.name = name; }
  getName() { return this.name; }
}
```

✅ **Rich Entities** - Business logic and domain behaviors:
```typescript
// ✅ GOOD: Rich entity with domain logic
class User {
  // ... constructor, factory methods

  rename(newName: string): Result.Result<User, Error> { /* validation + new instance */ }
  matchesSearchQuery(query: string): boolean { /* search logic */ }
  isSameAs(other: User): boolean { /* comparison logic */ }
}
```

❌ **Throwing Exceptions** - Breaks railway-oriented programming:
```typescript
// ❌ BAD: Throwing exceptions
static create(props: UserProps): User {
  if (!isValid(props.name)) {
    throw new Error("Invalid name");
  }
  return new User(props);
}
```

✅ **Returning Results** - Explicit error handling:
```typescript
// ✅ GOOD: Result-based error handling
static create(props: UserProps): Result.Result<User, InvalidNameError> {
  if (!isValid(props.name)) {
    return Result.fail(new InvalidNameError({ message: "..." }));
  }
  return Result.succeed(new User(props));
}
```

❌ **Hardcoded i18n** - Translation logic in domain:
```typescript
// ❌ BAD: Hardcoded French labels
toLabel(): string {
  const labels = { kg: "Kilogrammes", bunch: "Bottes" };
  return labels[this._value];
}
```

✅ **Value Only** - Let presentation layer handle translation:
```typescript
// ✅ GOOD: Just return the value
toString(): string {
  return this._value; // Return "kg", "bunch", etc.
}
// Translation happens in presentation layer using i18n library
```

### Error Organization

**CRITICAL: Domain errors MUST be co-located with their entities/value objects.**

Errors should be defined in the **same file** as the entity or value object that uses them, not in a centralized errors file.

**Structure:**
```
src/modules/data-sheets/domain/
├── entities/
│   ├── Crop.ts                    # Contains Crop entity + its errors
│   └── Variety.ts                 # Contains Variety entity + its errors
└── value-objects/
    └── ProductionUnit.ts          # Contains ProductionUnit + its error
```

**Example (Crop.ts):**
```typescript
import { TaggedError } from "@/libs/std/TaggedError";

// Errors defined at the top of the file
export class InvalidCropNameError extends TaggedError("InvalidCropName")<{
  message: string;
}> {}

export class InvalidCropIdError extends TaggedError("InvalidCropId")<{
  message: string;
}> {}

// Entity follows
export class Crop {
  // ... entity implementation
}
```

**Benefits of co-located errors:**
- **High cohesion**: Errors are defined next to the code that uses them
- **Easy discovery**: No need to search in a separate errors directory
- **Clear ownership**: Each entity owns its errors
- **Better scalability**: Modules can grow independently

**Anti-pattern:**
```typescript
// ❌ BAD: Centralized errors in separate file
// src/modules/data-sheets/domain/errors/DomainErrors.ts
export class InvalidCropNameError extends TaggedError(...) {}
export class InvalidVarietyNameError extends TaggedError(...) {}
// All errors mixed together
```

## Coding Patterns & Best Practices

### Functional Programming (Application/Infrastructure Layers)

Application and infrastructure layers can use FP patterns. When adding new code:

1. **Use `Result` for operations that can fail**:
   ```typescript
   function parseUser(data: unknown): Result.Result<User, ParseError> {
     // Use Result.succeed or Result.fail
   }
   ```

2. **Use `Option` for nullable values**:
   ```typescript
   function findUser(id: string): Option.Option<User> {
     // Use Option.some or Option.none
   }
   ```

3. **Use `pipe` for transformations**:
   ```typescript
   const result = pipe(
     input,
     validateInput,
     Result.map(transform),
     Result.andThen(saveToDb)
   );
   ```

### Error Handling

- Use `Result` for recoverable errors (don't throw)
- Use tagged errors with `_tag` field for discriminated error types
- Pattern match on results with `Result.match`

### Type Safety

- Avoid `any` types
- Use type guards with `Result.isSuccess`, `Option.isSome`
- Leverage TypeScript's discriminated unions

### Components

- Prefer named exports (default exports forbidden by Biome)
- Use functional components with hooks
- Keep components focused and composable

## TypeScript Configuration

- Uses project references: `tsconfig.app.json` for app code, `tsconfig.node.json` for build config
- Strict mode enabled
- Path mapping: `@/*` → `src/*`

## Build & Bundle

- Vite as build tool (not Bun.build despite existing CLAUDE.md suggestions)
- Uses SWC for fast React refresh (`@vitejs/plugin-react-swc`)
- Tailwind CSS v4 with Vite plugin

## When Writing New Code

### Architectural Checklist (Priority Order)

1. **Write tests FIRST** (TDD) - Red → Green → Refactor
2. **Respect layer boundaries** (DDD/Clean Architecture) - NEVER violate this
3. **Use dependency inversion** - Always depend on abstractions
4. **Apply dependency injection** - Never instantiate dependencies in business logic
5. Follow the FP patterns established in `src/libs/std/`
6. Use `Result` and `Option` instead of exceptions and nulls
7. Export named exports, not default exports
8. **Use `typescript-type-checker` agent** after EVERY code modification (MANDATORY)
9. **Use `lint-enforcer` agent** to fix linting issues after code changes
10. Keep line width under 90 characters
11. Use the `pipe` utility for readable transformation chains

## 🔄 Workflow Agents (CRITICAL)

**This project uses specialized sub-agents for key workflows. You MUST use these agents instead of manual commands.**

### Git Commit Workflow - `git-commit-strategist`

**When the user asks to commit changes, ALWAYS use the `git-commit-strategist` sub-agent.**

- Use the Task tool with `subagent_type: "git-commit-strategist"`
- The agent will analyze changes and create appropriate atomic commits
- DO NOT manually create commits - let the agent handle this
- The agent ensures commits follow Conventional Commits and best practices

**Usage:**
```
User: "Can you commit these changes?"
Claude: [Uses Task tool with git-commit-strategist]
```

### TypeScript Type Checking Workflow - `typescript-type-checker`

**CRITICAL: After EVERY code modification, you MUST use the `typescript-type-checker` sub-agent before presenting results to the user.**

- Use the Task tool with `subagent_type: "typescript-type-checker"`
- The agent will run TypeScript compilation checks and report any type errors
- DO NOT manually run `bunx tsc --noEmit` - let the agent handle this
- This is MANDATORY and must be done proactively after any code change

**Usage:**
```
Claude: [After modifying code]
Claude: [Uses Task tool with typescript-type-checker]
Claude: [Only then presents final code to user]
```

**When to trigger (MANDATORY):**
- After creating new files
- After modifying existing files
- After refactoring code
- Before presenting final implementation to user
- **NEVER skip this step** - type safety is critical

### Lint Enforcement Workflow - `lint-enforcer`

**When lint issues need fixing, ALWAYS use the `lint-enforcer` sub-agent.**

- Use the Task tool with `subagent_type: "lint-enforcer"`
- The agent will run diagnostics and fix linting issues automatically
- DO NOT manually run `bun run lint:fix` - let the agent handle this
- Trigger proactively after writing or modifying code

**Usage:**
```
User: "Fix the linting issues"
Claude: [Uses Task tool with lint-enforcer]
```

**Proactive triggers:**
- After completing a logical chunk of work
- Before committing changes
- When code doesn't meet linting standards

### Decision Tree for New Code

**Adding a new feature?**
1. **Create feature branch** following naming convention (e.g., `feature/data-sheets`)
2. **Identify the bounded context** - Create `src/modules/{module-name}/` if new domain
3. **Write tests first** describing the expected behavior
4. **Define domain entities (OOP)** - Rich classes with behavior, use Result for validation
   - Create entities in `src/modules/{module}/domain/entities/`
   - Create value objects in `src/modules/{module}/domain/value-objects/`
   - Create domain errors in `src/modules/{module}/domain/errors/`
   - Use UUID v7 for entity IDs
   - Use Zod for validation
   - Use TaggedError for domain errors
   - Return Result types (never throw)
   - Make operations immutable (return new instances)
   - Avoid i18n in domain (return values, translate in presentation)
5. **Create use cases** with port interfaces (application layer)
6. **Implement adapters** (infrastructure layer)
7. **Build UI components** (presentation layer)
8. **Wire dependencies** at composition root
9. **Verify all tests pass** and refactor if needed
10. **Use git-commit-strategist** to create clean commits

**Need to call an API?**
- ✅ Write test with mocked API response first
- ✅ Define a port interface in `application/ports/`
- ✅ Implement adapter in `infrastructure/http/`
- ✅ Inject implementation into use case
- ❌ NEVER call API directly from a component

**Writing business logic?**
- ✅ Write failing tests first (TDD)
- ✅ Keep it in `domain/` or `application/use-cases/`
- ✅ Make it pure and testable
- ✅ Use `Result` and `Option` for error handling
- ❌ NEVER put it in React components
- ❌ NEVER implement before writing tests