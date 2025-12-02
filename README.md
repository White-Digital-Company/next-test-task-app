# Next Test Task App for White Digital

## Overview

This test is to evaluate:

- **Layout Skills:** How you create and style layouts in NextJS.
- **API Integration:** How you connect and interact with API endpoints.
- **Git Workflow:** How you work with Git, including the amount and quality of your commits, and the clarity of your commit messages.
- **Code Quality:** Your ability to write clean, maintainable, and well-structured code following best practices.

### Tasks:

1. Create layouts for two screens as specified in the provided Figma design.
2. Connect the application to API.
3. Use shadcn/ui for UI components.
4. Use Tailwind for styling.
5. Use Tanstack Query for data fetching and state management.
6. Generate hooks for Tanstack Query.
7. Use environment variables for configuration.

### Result

- Created PR to main branch in forked repo.
- Recording for browser, showcasing both desktop and mobile screen sizes.

### Setup

1. Fork Repository and clone repo.
2. Install Dependencies.
   ```bash
   pnpm install
   ```
3. Create `.env.local` file in the root directory with the following:
   ```
   NEXT_PUBLIC_API_URL=https://683857ff2c55e01d184cee44.mockapi.io/api/v1
   ```
4. Run the development server:
   ```bash
   pnpm dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser.
6. Create PR to main and send the link to it back for review.
7. Screen recordings can be provided any way.

### Acceptance Criteria

- Two fully implemented screens as per the Figma design.
- Integration with the provided API endpoint.
- shadcn/ui as UI component library.
- Styled components using Tailwind.
- Data fetching using Tanstack Query.
- Environment variables configuration.
- Recorded videos of the application running on browser for desktop and mobile screen sizes.

### Resources

- [Figma Design Link](https://www.figma.com/design/6BexdcpNgEPE4tdeqOKB05/Next-Test-Task-App?node-id=0-1&t=h41aWaa9Ikm69JTp-1)
- [API GET REQUEST FOR TASKS](https://683857ff2c55e01d184cee44.mockapi.io/api/v1/tasks)

If you have any questions or need further clarification, feel free to reach out.
