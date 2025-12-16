// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'intro',
      label: 'Introduction'
    },
    {
      type: 'category',
      label: 'Module 1: Foundations of Physical AI and Humanoid Robotics',
      items: [
        {
          type: 'doc',
          id: 'module-1-foundations/foundations-intro',
          label: 'Lesson 1.1: Introduction to Physical AI Concepts and Principles'
        },
        {
          type: 'doc',
          id: 'module-1-foundations/foundations-history',
          label: 'Lesson 1.2: History and Evolution of Humanoid Robotics'
        },
        {
          type: 'doc',
          id: 'module-1-foundations/foundations-architecture',
          label: 'Lesson 1.3: Core Components and Architecture of Humanoid Systems'
        }
      ],
      link: {
        type: 'generated-index',
        description: 'Learn about the foundational concepts of Physical AI and the history of humanoid robotics.'
      }
    },
    {
      type: 'category',
      label: 'Module 2: Perception and Sensing in Humanoid Robotics',
      items: [
        {
          type: 'doc',
          id: 'module-2-perception/perception-sensors',
          label: 'Lesson 2.1: Sensor Technologies for Environmental Awareness'
        },
        {
          type: 'doc',
          id: 'module-2-perception/perception-vision',
          label: 'Lesson 2.2: Computer Vision in Humanoid Systems'
        },
        {
          type: 'doc',
          id: 'module-2-perception/perception-integration',
          label: 'Lesson 2.3: Multimodal Sensory Integration'
        }
      ],
      link: {
        type: 'generated-index',
        description: 'Explore how humanoid robots perceive and understand their environment through various sensors.'
      }
    },
    {
      type: 'category',
      label: 'Module 3: Locomotion, Control, and Actuation',
      items: [
        {
          type: 'doc',
          id: 'module-3-locomotion/locomotion-principles',
          label: 'Lesson 3.1: Principles of Bipedal Locomotion and Balance'
        },
        {
          type: 'doc',
          id: 'module-3-locomotion/locomotion-control',
          label: 'Lesson 3.2: Control Systems for Humanoid Movement'
        },
        {
          type: 'doc',
          id: 'module-3-locomotion/locomotion-actuation',
          label: 'Lesson 3.3: Actuator Technologies and Motor Control'
        }
      ],
      link: {
        type: 'generated-index',
        description: 'Understand how humanoid robots move, maintain balance, and control their actuators.'
      }
    },
    {
      type: 'category',
      label: 'Module 4: Intelligence, Learning, and Human-Robot Interaction',
      items: [
        {
          type: 'doc',
          id: 'module-4-intelligence/intelligence-ml',
          label: 'Lesson 4.1: AI and Machine Learning for Humanoid Robots'
        },
        {
          type: 'doc',
          id: 'module-4-intelligence/intelligence-cognition',
          label: 'Lesson 4.2: Cognitive Architectures and Decision Making'
        },
        {
          type: 'doc',
          id: 'module-4-intelligence/intelligence-interaction',
          label: 'Lesson 4.3: Human-Robot Interaction and Social Robotics'
        }
      ],
      link: {
        type: 'generated-index',
        description: 'Discover how AI, cognitive architectures, and social interaction enable intelligent humanoid behavior.'
      }
    }
  ],
};

module.exports = sidebars;