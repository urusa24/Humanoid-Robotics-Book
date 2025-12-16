# Data Model for Modular Book Structure

## Entity: Module
- **Fields**:
  - id: String (unique identifier, e.g. "module-1-foundations")
  - title: String (display title, e.g. "Foundations of Physical AI and Humanoid Robotics")
  - position: Integer (1-4, order in the sequence)
  - description: String (brief overview of the module content)
  - lessons: Array (collection of Lesson entities belonging to this module)

- **Validation rules**:
  - Must have exactly 3 lessons associated
  - Position must be between 1 and 4
  - Title must be unique among all modules

- **State transitions**: N/A (static educational content)

## Entity: Lesson
- **Fields**:
  - id: String (unique identifier, e.g. "foundations-intro")
  - title: String (display title, e.g. "Introduction to Physical AI Concepts and Principles")
  - position: Integer (1-3, order within the module)
  - module_id: String (foreign key to parent Module)
  - content: String (Markdown content of the lesson)
  - learning_objectives: Array (list of learning objectives)
  - key_concepts: Array (list of key concepts covered)
  - exercises: Array (list of exercises/activities)
  - further_reading: Array (list of references and resources)
  - prerequisites: Array (list of required prior lessons or concepts)

- **Validation rules**:
  - Each lesson belongs to exactly one module
  - Position must be between 1 and 3
  - ID must be unique among all lessons
  - Content must follow the standardized template structure

- **State transitions**: N/A (static educational content)

## Entity: NavigationItem
- **Fields**:
  - id: String (unique identifier)
  - label: String (display text in navigation)
  - url: String (relative path to the lesson or module)
  - parent_id: String (ID of parent item, null for top-level items)
  - position: Integer (order in navigation)
  - type: String (either "module" or "lesson")

- **Validation rules**:
  - If type is "lesson", must have a valid parent module
  - URLs must correspond to actual content files
  - Position must be unique among siblings

## Entity: Configuration
- **Fields**:
  - site_title: String (overall title of the book/website)
  - site_description: String (brief description of the content)
  - theme_config: Object (Docusaurus theme settings)
  - sidebar_config: Object (navigation hierarchy configuration)

- **Validation rules**:
  - Site title and description must not be empty
  - Theme config must be valid Docusaurus configuration
  - Sidebar config must match the actual content structure

## Relationships
- Module (1) → (3) Lesson: One module contains exactly 3 lessons
- Module (1) → (1) NavigationItem: Each module maps to a navigation item
- Lesson (1) → (1) NavigationItem: Each lesson maps to a navigation item
- NavigationItem (1) → (M) NavigationItem: Navigation items form a hierarchical structure

## States
Since this is a documentation project with static content, there are no state transitions. All entities represent static educational content that will be maintained and updated over time as needed.