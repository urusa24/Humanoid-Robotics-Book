# Physical AI and Humanoid Robotics Book - Documentation

Welcome to the developer documentation for the Physical AI and Humanoid Robotics Book project.

## Project Structure

```
Humanoid-Robotics-Book/
├── docs/                     # Documentation content
│   ├── ai-humanoid-robotics/ # Main book content
│   │   ├── chapter-1/        # Chapter 1 lessons
│   │   │   ├── lesson-1.md
│   │   │   ├── lesson-2.md
│   │   │   └── lesson-3.md
│   │   ├── chapter-2/        # Chapter 2 lessons (future content)
│   │   └── intro.md          # Introduction page
│   └── ...                   # Additional documentation
├── src/                      # Custom React components and pages
│   ├── components/           # Reusable components
│   │   ├── Breadcrumbs.js
│   │   ├── CodePlayground.js
│   │   ├── ImageModal.js
│   │   ├── LessonLayout.js
│   │   ├── NavigationButtons.js
│   │   ├── Quiz.js
│   │   ├── Assignment.js
│   │   └── ResourceDownload.js
│   └── css/
│       └── custom.css        # Custom styles
├── static/                   # Static assets
│   ├── img/                  # Images
│   └── resources/            # Downloadable resources
├── package.json              # Project dependencies and scripts
├── docusaurus.config.js      # Docusaurus configuration
└── sidebars.js               # Navigation structure
```

## Development

### Installation

```bash
npm install
```

### Local Development

```bash
npm start
```

This command starts a local development server and opens the documentation in your browser. Most changes are reflected live without having to restart the server.

### Build

```bash
npm run build
```

This command generates static content into the `build` directory and can be served using any static hosting service.

### Deployment

```bash
npm run deploy
```

This command builds the static content and deploys it to GitHub Pages.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make changes
4. Commit changes (`git commit -m 'Add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a pull request

## Components

The project includes several custom components for the book:

- `LessonLayout.js`: Custom layout for book lessons with learning outcomes and exercises
- `NavigationButtons.js`: Previous/Next navigation between lessons
- `Breadcrumbs.js`: Breadcrumbs showing chapter/lesson hierarchy
- `CodePlayground.js`: Interactive code execution environment
- `Quiz.js`: Interactive quiz component
- `Assignment.js`: Assignment submission component
- `ResourceDownload.js`: Download links for supplementary resources
- `ImageModal.js`: Modal for enlarged image viewing

## Custom Styles

The `src/css/custom.css` file contains accessibility enhancements and book-specific styling based on the Infima framework.

## Accessibility

The site follows WCAG 2.1 AA standards with:
- Sufficient color contrast
- Proper heading structure
- Focus indicators for keyboard navigation
- Semantic HTML elements
- ARIA attributes where appropriate

## Offline Capability

The site uses a PWA approach with service workers to enable offline reading using the `@docusaurus/plugin-pwa`.