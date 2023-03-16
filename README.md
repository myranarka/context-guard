# context-guard

A comprehensive toolkit for managing application states, verifying data integrity through hashing, and implementing robust testing hooks for AI workflows.

`context-guard` is a modular framework designed to provide essential utilities for state management, secure data verification, API interaction hooks (especially for AI models), and comprehensive testing infrastructure. It focuses on ensuring application stability, data integrity, and predictable behavior within complex, data-intensive environments, particularly those involving machine learning or sophisticated user interfaces.

## Features

*   **Application State Management:** Tools to manage and persist application states through core memory rooms and structured state objects.
*   **Data Integrity Verification:** Implements hashing mechanisms for verifying data integrity and ensuring secure operations, including lockfile verification.
*   **AI Workflow Integration:** Dedicated modules for interacting with AI models (`ai_models`, `openai_schema`) and implementing specific writing plans or research states.
*   **Robust Testing Hooks:** Comprehensive testing utilities (`pnpm_hooks_test`, module tests) and specialized test routes to ensure reliability across complex application logic.
*   **Middleware and Configuration:** Handlers for application middleware, configuration gates, and environment-specific settings.
*   **UI and Input Utilities:** Components and utilities for managing user input, selections (fancy select), layout startup, and theme management.

## Getting Started

Since `context-guard` is a comprehensive toolkit, the setup primarily involves configuring dependencies for its various modules.

### Prerequisites

*   Node.js environment
*   npm or pnpm package manager

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/myranarka/context-guard.git
    cd context-guard
    ```

2.  Install dependencies:
    ```bash
    pnpm install
    ```

## Core Concepts and Usage

The toolkit is structured around several core modules designed to address different facets of application development and AI workflow management.

### State and Memory Management
Core functionality is provided by modules focused on persistence and state tracking, allowing applications to reliably maintain context throughout execution.

*   **`src/core/memory_room.tsx`**: Manages the persistent storage and retrieval of application states.
*   **`src/core/research_state.ts`**: Facilitates the tracking of complex research or workflow states.
*   **`src/core/app_shell.ts`**: Controls the foundational startup sequence and layout structure of the application environment.

### Data Integrity and Hashing
Modules dedicated to verifying data security and ensuring integrity during operations.

*   **`src/pnpm_hash_finder.ts`**: Utilities for locating and verifying data hashes.
*   **`src/config/lockfile_verification.ts`**: Ensures the integrity of project configuration files (lockfiles).

### AI and API Hooks
Functionality for managing interactions with external services, especially large language models.

*   **`src/api/ai_models.ts`**: The primary interface for interacting with various AI model services.
*   **`src/api/openai_schema.ts`**: Defines and manages schemas related to OpenAI interactions.
*   **`src/api/rich_tool_result.ts`**: Handles the structure and retrieval of complex results from tool execution.

### Workflow and Policy Hooks
Modules designed for managing procedural logic, policy enforcement, and data processing workflows.

*   **`src/policy_hooks.ts`**: Implements hooks for enforcing application-specific policies during runtime.
*   **`src/polyflow_writing_plans.ts`**: Tools for defining, tracking, and executing complex writing or development plans within a workflow.
*   **`src/middleware_handler.ts`**: Manages the flow of data and execution through middleware layers.

### Testing Infrastructure
A robust set of testing utilities to ensure the stability and correctness of all integrated components.

*   **`tests/*.ts`**: Dedicated test suites for verifying core functionality, module interactions, and external API hooks.
*   **`src/testing_token_routes.ts`**: Defines routes and logic necessary for securely handling authentication tokens during testing.