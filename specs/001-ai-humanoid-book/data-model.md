# Data Model: Physical AI & Humanoid Robotics Book

## Entities

### Chapter
- **name**: String - The title of the chapter
- **description**: String - A brief overview of the chapter content
- **lessons**: Array<Lesson> - The lessons contained within this chapter
- **learningObjectives**: Array<String> - The objectives learners should achieve
- **prerequisites**: Array<String> - What learners should know before starting
- **estimatedDuration**: Number - Estimated time to complete in minutes

### Lesson
- **id**: String - Unique identifier for the lesson
- **title**: String - The lesson title
- **content**: String - The main content in Markdown format
- **learningObjectives**: Array<String> - Specific objectives for this lesson
- **examples**: Array<Example> - Code or practical examples in the lesson
- **exercises**: Array<Exercise> - Practice problems or quizzes
- **chapterId**: String - Reference to the parent chapter
- **nextLessonId**: String? - Reference to the next lesson in sequence
- **prevLessonId**: String? - Reference to the previous lesson in sequence

### Example
- **id**: String - Unique identifier for the example
- **type**: String - Type of example (code, diagram, simulation, etc.)
- **title**: String - Brief title for the example
- **description**: String - Explanation of the example
- **code**: String? - The code content if it's a code example
- **language**: String? - Programming language if it's a code example
- **interactive**: Boolean - Whether this example has interactive elements

### Exercise
- **id**: String - Unique identifier for the exercise
- **type**: String - Type of exercise (quiz, assignment, practical task)
- **title**: String - Title of the exercise
- **description**: String - Detailed description of the exercise
- **difficulty**: String - Level of difficulty (beginner, intermediate, advanced)
- **solution**: String? - The solution if applicable
- **lessonId**: String - Reference to the parent lesson

### UserProgress
- **userId**: String - Unique identifier for the user
- **lessonId**: String - The lesson being tracked
- **chapterId**: String - The chapter being tracked
- **status**: String - Completion status (in-progress, complete, bookmarked)
- **lastAccessed**: Date - When the user last accessed this content
- **progressPercentage**: Number - How much of the lesson is completed
- **startDate**: Date - When the user started the lesson
- **completedDate**: Date? - When the user completed the lesson