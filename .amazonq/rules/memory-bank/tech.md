# Technology Stack

## Programming Languages
- **TypeScript** - Primary language for GHES synchronization tooling
- **YAML** - Workflow definition language for GitHub Actions
- **JSON** - Configuration and metadata files
- **Shell/Bash** - Git operations and system commands in sync scripts

## Core Dependencies

### GHES Sync Tool (`script/sync-ghes/`)
- **Runtime**: Node.js (TypeScript compilation target)
- **TypeScript**: v3.9.2 - Type-safe development
- **ts-node**: v8.10.1 - Direct TypeScript execution
- **js-yaml**: v3.13.1 - YAML parsing and manipulation
- **@types/js-yaml**: v3.12.4 - TypeScript definitions for js-yaml
- **@types/node**: v14.0.1 - Node.js TypeScript definitions

### Package Management
- **npm** - Package manager with lock file for reproducible builds
- **package-lock.json** - Dependency version locking

## Build System
- **TypeScript Compiler** - Transpiles TypeScript to JavaScript
- **tsconfig.json** - TypeScript compilation configuration
- No complex build pipeline - direct ts-node execution for scripts

## Development Tools
- **Git** - Version control with automated branch management
- **GitHub Actions** - CI/CD platform for workflow execution
- **Node.js File System APIs** - File operations for workflow processing

## Configuration Management
- **settings.json** - GHES compatibility configuration
  - Folder paths for workflow scanning
  - Allowlist of GHES-compatible actions
- **tsconfig.json** - TypeScript compiler options
- **package.json** - Node.js project metadata and scripts

## Runtime Environment
- **Node.js** - JavaScript runtime for TypeScript execution
- **File System Access** - Read/write operations for workflow files
- **Process Execution** - Git command execution via child processes
- **YAML Processing** - Parse and validate GitHub Actions workflows

## Development Commands
```bash
# Install dependencies
npm install

# Run GHES synchronization
npm run sync-ghes

# TypeScript compilation (if needed)
npx tsc

# Direct execution
npx ts-node index.ts
```

## External Integrations
- **GitHub API** - Workflow template system integration
- **Git CLI** - Branch management and file synchronization
- **GitHub Actions** - Workflow execution environment
- **YAML Specification** - GitHub Actions workflow schema compliance

## File Formats
- **`.yml`** - GitHub Actions workflow definitions
- **`.json`** - Configuration and metadata files
- **`.ts`** - TypeScript source code
- **`.svg`** - Scalable vector graphics for workflow icons
- **`.md`** - Documentation and contribution guidelines