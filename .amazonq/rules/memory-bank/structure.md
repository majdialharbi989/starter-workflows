# Project Structure

## Directory Organization

### Core Workflow Categories
- **`ci/`** - Continuous Integration workflows for various programming languages and frameworks
  - Contains 40+ YAML workflow files (.yml) for different tech stacks
  - Each workflow has a corresponding properties file in `ci/properties/`
  - Covers languages: Python, Node.js, Java, Go, Rust, C++, PHP, Ruby, etc.
  - Includes specialized workflows for Docker, cloud platforms (AWS, Azure, Google), and package publishing

- **`automation/`** - Repository automation workflows
  - `manual.yml` - Manual workflow triggers
  - `stale.yml` - Automated stale issue and PR management
  - Properties files in `automation/properties/`

- **`pages/`** - Static site deployment workflows for GitHub Pages
  - Support for popular static site generators: Jekyll, Hugo, Gatsby, Next.js, Nuxt.js, Astro
  - `static.yml` for basic HTML/CSS sites
  - Properties files in `pages/properties/`

- **`code-scanning/`** - Security and code analysis workflows
  - `codeql.yml` - GitHub's CodeQL security scanning
  - Properties in `code-scanning/properties/`

### Supporting Infrastructure
- **`icons/`** - SVG icon library for workflow templates
  - 40+ technology-specific icons (python.svg, nodejs.svg, docker.svg, etc.)
  - Used in GitHub UI for visual workflow identification

- **`script/sync-ghes/`** - GitHub Enterprise Server synchronization tooling
  - TypeScript-based automation for GHES compatibility
  - Filters workflows based on allowed actions for enterprise environments
  - Automated git branch management and workflow synchronization

### Configuration Files
- **`.github/workflows/`** - Repository's own CI/CD workflows
  - `sync_ghes.yaml` - Automated GHES synchronization pipeline

## Architectural Patterns

### Workflow Template Structure
Each workflow template follows a consistent pattern:
1. **YAML Workflow File** (`*.yml`) - The actual GitHub Actions workflow
2. **Properties File** (`*.properties.json`) - Metadata for GitHub UI display
3. **Associated Icon** (optional) - SVG icon in the icons directory

### Properties Schema
```json
{
  "name": "Display name in GitHub UI",
  "description": "Workflow description for users",
  "iconName": "icon-filename-without-extension",
  "categories": ["category1", "category2"]
}
```

### GHES Compatibility System
- **Filtering Logic**: Analyzes workflow files to identify used actions
- **Allowlist Management**: Maintains list of GHES-compatible actions in `settings.json`
- **Branch Strategy**: Separate `ghes` branch for enterprise-compatible workflows
- **Automated Sync**: Removes incompatible workflows and syncs compatible ones

## Component Relationships
- Workflow files reference icons through properties metadata
- GHES sync script processes both CI and automation workflows
- Properties files enable categorization and searchability in GitHub UI
- Icon library provides visual consistency across all workflow templates

## Development Workflow
1. New workflows added to appropriate category directory
2. Properties file created with metadata
3. Icon added to icons directory if needed
4. GHES compatibility automatically evaluated and synced
5. Changes deployed through GitHub's workflow template system