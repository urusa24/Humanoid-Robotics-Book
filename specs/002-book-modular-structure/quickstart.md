# Quickstart Guide: Modular Book Structure Implementation

## Overview
This guide provides a quick overview of the implementation steps needed to create the modular book structure for the Physical AI & Humanoid Robotics book using Docusaurus.

## Prerequisites
- Node.js v18+ installed
- npm or yarn package manager
- Git for version control
- Basic knowledge of Markdown and Docusaurus

## Setup Process

### 1. Clone or Navigate to Repository
```bash
cd /path/to/Humanoid-Robotics-Book
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Create Module Directories
```bash
mkdir -p docs/module-1-foundations
mkdir -p docs/module-2-perception
mkdir -p docs/module-3-locomotion
mkdir -p docs/module-4-intelligence
```

### 4. Create Lesson Files
Create the 12 lesson files using the standardized template:

```bash
# Module 1
touch docs/module-1-foundations/foundations-intro.md
touch docs/module-1-foundations/foundations-history.md
touch docs/module-1-foundations/foundations-architecture.md

# Module 2
touch docs/module-2-perception/perception-sensors.md
touch docs/module-2-perception/perception-vision.md
touch docs/module-2-perception/perception-integration.md

# Module 3
touch docs/module-3-locomotion/locomotion-principles.md
touch docs/module-3-locomotion/locomotion-control.md
touch docs/module-3-locomotion/locomotion-actuation.md

# Module 4
touch docs/module-4-intelligence/intelligence-ml.md
touch docs/module-4-intelligence/intelligence-cognition.md
touch docs/module-4-intelligence/intelligence-interaction.md
```

### 5. Update Sidebar Configuration
Update `sidebars.js` to reflect the new module/lesson structure:

```javascript
// sidebars.js
module.exports = {
  docs: [
    {
      type: 'category',
      label: 'Foundations of Physical AI and Humanoid Robotics',
      items: [
        'module-1-foundations/foundations-intro',
        'module-1-foundations/foundations-history',
        'module-1-foundations/foundations-architecture'
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Perception and Sensing in Humanoid Robotics',
      items: [
        'module-2-perception/perception-sensors',
        'module-2-perception/perception-vision',
        'module-2-perception/perception-integration'
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Locomotion, Control, and Actuation',
      items: [
        'module-3-locomotion/locomotion-principles',
        'module-3-locomotion/locomotion-control',
        'module-3-locomotion/locomotion-actuation'
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Intelligence, Learning, and Human-Robot Interaction',
      items: [
        'module-4-intelligence/intelligence-ml',
        'module-4-intelligence/intelligence-cognition',
        'module-4-intelligence/intelligence-interaction'
      ],
      collapsed: false,
    },
  ],
};
```

### 6. Create Content Using Standard Template
For each lesson file, use the standard template:

```markdown
---
title: Introduction to Physical AI Concepts and Principles
sidebar_position: 1
---

# Introduction to Physical AI Concepts and Principles

## Overview

This lesson introduces the fundamental concepts and principles of Physical AI and provides a foundation for understanding how these principles apply to humanoid robotics.

## Learning Objectives

By the end of this lesson, you will be able to:
- Define Physical AI and distinguish it from traditional AI approaches
- Explain the core principles that guide Physical AI implementations
- Identify key challenges and opportunities in Physical AI research

## Content

[Main lesson content with appropriate headings, code examples, diagrams, etc.]

## Key Concepts

- Concept 1: [Brief description]
- Concept 2: [Brief description]
- Concept 3: [Brief description]

## Exercises/Activities

1. [Practical exercise 1]
2. [Practical exercise 2]

## Summary

[Brief recap of the lesson content]

## Further Reading

- Reference 1: [Title and link]
- Reference 2: [Title and link]
```

### 7. Test the Implementation
```bash
npm run start
```

This will launch the Docusaurus development server where you can verify:
- Navigation works correctly
- All 12 lessons are accessible
- Content displays properly
- Cross-links between lessons work

### 8. Build and Deploy
```bash
npm run build
```

The generated static files in the `build/` directory can be deployed to any static hosting service.

## Best Practices

1. **Content Organization**: Keep lessons self-contained but ensure they build sequentially on previous lessons
2. **Accessibility**: Include alt text for images and maintain proper heading hierarchy
3. **Cross-linking**: Use relative links between related concepts in different modules
4. **Validation**: Run accessibility checks and content validation before publishing
5. **Consistency**: Follow the standardized template for all lessons to ensure a uniform experience

## Troubleshooting

- If navigation doesn't appear properly, check that your sidebar configuration matches the file paths exactly
- If pages return 404, ensure the file paths and names match the sidebar configuration
- If styling issues occur, verify that all lesson files follow the standard template format