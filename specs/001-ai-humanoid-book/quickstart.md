# Quickstart: Physical AI & Humanoid Robotics Book

## Getting Started

To get started with the Physical AI & Humanoid Robotics Book project:

1. **Prerequisites**
   - Node.js 18+ installed
   - npm or yarn package manager
   - Git for version control

2. **Setup**
   ```bash
   # Clone the repository
   git clone <repository-url>
   
   # Navigate to project directory
   cd <project-name>
   
   # Install dependencies
   npm install
   ```

3. **Development Server**
   ```bash
   # Start the development server
   npm start
   ```
   This will start the Docusaurus development server and open the book in your browser at http://localhost:3000.

4. **Adding New Content**
   - Add new chapters/lessons to the `docs/ai-humanoid-robotics/` directory
   - Use the existing lesson format as a template
   - Update `sidebars.js` to include new content in the navigation

5. **Building for Production**
   ```bash
   # Build the static site
   npm run build
   ```
   The built site will be in the `build/` directory and can be deployed to any static hosting service.

## Content Structure

The book follows this structure:

```
docs/
├── ai-humanoid-robotics/
│   ├── intro.md
│   └── chapter-1/
│       ├── lesson-1.md
│       ├── lesson-2.md
│       └── lesson-3.md
```

Each lesson should follow the standard Docusaurus Markdown format with frontmatter including:
- `id`: Unique identifier
- `title`: Display title
- `sidebar_label`: Navigation label
- `description`: Brief description

## Interactive Elements

The book includes several interactive elements:

- **Code blocks**: Use triple backticks with language specification
- **Interactive code playgrounds**: Use the `CodePlayground` component
- **Quizzes**: Use the `Quiz` component with questions and answers
- **Assignments**: Use the `Assignment` component for practical tasks

## Contributing

To contribute new content or improvements:

1. Fork the repository
2. Create a new branch for your changes
3. Add or modify content following the existing format
4. Test changes using the development server
5. Submit a pull request with a clear description of your changes