import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/docs',
    component: ComponentCreator('/docs', '881'),
    routes: [
      {
        path: '/docs',
        component: ComponentCreator('/docs', '358'),
        routes: [
          {
            path: '/docs',
            component: ComponentCreator('/docs', '10d'),
            routes: [
              {
                path: '/docs/',
                component: ComponentCreator('/docs/', '50c'),
                exact: true
              },
              {
                path: '/docs/ai-humanoid-robotics/chapter-1/lesson-1',
                component: ComponentCreator('/docs/ai-humanoid-robotics/chapter-1/lesson-1', 'f55'),
                exact: true
              },
              {
                path: '/docs/ai-humanoid-robotics/chapter-1/lesson-2',
                component: ComponentCreator('/docs/ai-humanoid-robotics/chapter-1/lesson-2', '2a0'),
                exact: true
              },
              {
                path: '/docs/ai-humanoid-robotics/chapter-1/lesson-3',
                component: ComponentCreator('/docs/ai-humanoid-robotics/chapter-1/lesson-3', 'd3f'),
                exact: true
              },
              {
                path: '/docs/ai-vision',
                component: ComponentCreator('/docs/ai-vision', '03e'),
                exact: true
              },
              {
                path: '/docs/category/module-1-foundations-of-physical-ai-and-humanoid-robotics',
                component: ComponentCreator('/docs/category/module-1-foundations-of-physical-ai-and-humanoid-robotics', '70a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/module-2-perception-and-sensing-in-humanoid-robotics',
                component: ComponentCreator('/docs/category/module-2-perception-and-sensing-in-humanoid-robotics', 'bef'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/module-3-locomotion-control-and-actuation',
                component: ComponentCreator('/docs/category/module-3-locomotion-control-and-actuation', '686'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/module-4-intelligence-learning-and-human-robot-interaction',
                component: ComponentCreator('/docs/category/module-4-intelligence-learning-and-human-robot-interaction', '342'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/control-locomotion',
                component: ComponentCreator('/docs/control-locomotion', '574'),
                exact: true
              },
              {
                path: '/docs/ethics-safety',
                component: ComponentCreator('/docs/ethics-safety', 'cbf'),
                exact: true
              },
              {
                path: '/docs/hri',
                component: ComponentCreator('/docs/hri', '8a1'),
                exact: true
              },
              {
                path: '/docs/intro',
                component: ComponentCreator('/docs/intro', '61d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/introduction',
                component: ComponentCreator('/docs/introduction', '6e1'),
                exact: true
              },
              {
                path: '/docs/mechanical-design',
                component: ComponentCreator('/docs/mechanical-design', 'a5e'),
                exact: true
              },
              {
                path: '/docs/module-1-foundations/foundations-architecture',
                component: ComponentCreator('/docs/module-1-foundations/foundations-architecture', '752'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/module-1-foundations/foundations-history',
                component: ComponentCreator('/docs/module-1-foundations/foundations-history', '1ea'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/module-1-foundations/foundations-intro',
                component: ComponentCreator('/docs/module-1-foundations/foundations-intro', '8c7'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/module-2-perception/perception-integration',
                component: ComponentCreator('/docs/module-2-perception/perception-integration', 'aac'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/module-2-perception/perception-sensors',
                component: ComponentCreator('/docs/module-2-perception/perception-sensors', '7ae'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/module-2-perception/perception-vision',
                component: ComponentCreator('/docs/module-2-perception/perception-vision', '7b7'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/module-3-locomotion/locomotion-actuation',
                component: ComponentCreator('/docs/module-3-locomotion/locomotion-actuation', '3a8'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/module-3-locomotion/locomotion-control',
                component: ComponentCreator('/docs/module-3-locomotion/locomotion-control', 'be0'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/module-3-locomotion/locomotion-principles',
                component: ComponentCreator('/docs/module-3-locomotion/locomotion-principles', '63a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/module-4-intelligence/intelligence-cognition',
                component: ComponentCreator('/docs/module-4-intelligence/intelligence-cognition', '8ea'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/module-4-intelligence/intelligence-interaction',
                component: ComponentCreator('/docs/module-4-intelligence/intelligence-interaction', '06f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/module-4-intelligence/intelligence-ml',
                component: ComponentCreator('/docs/module-4-intelligence/intelligence-ml', '7ab'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', '2bc'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
