import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/Humanoid-Robotics-Book/404',
    component: ComponentCreator('/Humanoid-Robotics-Book/404', 'c17'),
    exact: true
  },
  {
    path: '/Humanoid-Robotics-Book/docs',
    component: ComponentCreator('/Humanoid-Robotics-Book/docs', '654'),
    routes: [
      {
        path: '/Humanoid-Robotics-Book/docs',
        component: ComponentCreator('/Humanoid-Robotics-Book/docs', 'f1c'),
        routes: [
          {
            path: '/Humanoid-Robotics-Book/docs',
            component: ComponentCreator('/Humanoid-Robotics-Book/docs', 'f6d'),
            routes: [
              {
                path: '/Humanoid-Robotics-Book/docs/',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/', '26d'),
                exact: true
              },
              {
                path: '/Humanoid-Robotics-Book/docs/ai-humanoid-robotics/chapter-1/lesson-1',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/ai-humanoid-robotics/chapter-1/lesson-1', 'f1a'),
                exact: true
              },
              {
                path: '/Humanoid-Robotics-Book/docs/ai-humanoid-robotics/chapter-1/lesson-2',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/ai-humanoid-robotics/chapter-1/lesson-2', '8c9'),
                exact: true
              },
              {
                path: '/Humanoid-Robotics-Book/docs/ai-humanoid-robotics/chapter-1/lesson-3',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/ai-humanoid-robotics/chapter-1/lesson-3', '603'),
                exact: true
              },
              {
                path: '/Humanoid-Robotics-Book/docs/ai-vision',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/ai-vision', 'c92'),
                exact: true
              },
              {
                path: '/Humanoid-Robotics-Book/docs/control-locomotion',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/control-locomotion', 'af4'),
                exact: true
              },
              {
                path: '/Humanoid-Robotics-Book/docs/ethics-safety',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/ethics-safety', '47b'),
                exact: true
              },
              {
                path: '/Humanoid-Robotics-Book/docs/hri',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/hri', '343'),
                exact: true
              },
              {
                path: '/Humanoid-Robotics-Book/docs/intro',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/intro', '722'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-Robotics-Book/docs/introduction',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/introduction', 'bc8'),
                exact: true
              },
              {
                path: '/Humanoid-Robotics-Book/docs/mechanical-design',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/mechanical-design', '699'),
                exact: true
              },
              {
                path: '/Humanoid-Robotics-Book/docs/module-1-foundations/foundations-architecture',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/module-1-foundations/foundations-architecture', 'cf2'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-Robotics-Book/docs/module-1-foundations/foundations-history',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/module-1-foundations/foundations-history', '672'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-Robotics-Book/docs/module-1-foundations/foundations-intro',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/module-1-foundations/foundations-intro', '7ab'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-Robotics-Book/docs/module-2-perception/perception-integration',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/module-2-perception/perception-integration', 'abc'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-Robotics-Book/docs/module-2-perception/perception-sensors',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/module-2-perception/perception-sensors', '03e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-Robotics-Book/docs/module-2-perception/perception-vision',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/module-2-perception/perception-vision', '23a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-Robotics-Book/docs/module-3-locomotion/locomotion-actuation',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/module-3-locomotion/locomotion-actuation', '3fe'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-Robotics-Book/docs/module-3-locomotion/locomotion-control',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/module-3-locomotion/locomotion-control', '517'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-Robotics-Book/docs/module-3-locomotion/locomotion-principles',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/module-3-locomotion/locomotion-principles', 'b13'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-Robotics-Book/docs/module-4-intelligence/intelligence-cognition',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/module-4-intelligence/intelligence-cognition', 'd04'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-Robotics-Book/docs/module-4-intelligence/intelligence-interaction',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/module-4-intelligence/intelligence-interaction', '8f6'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-Robotics-Book/docs/module-4-intelligence/intelligence-ml',
                component: ComponentCreator('/Humanoid-Robotics-Book/docs/module-4-intelligence/intelligence-ml', '2f0'),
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
    path: '/Humanoid-Robotics-Book/',
    component: ComponentCreator('/Humanoid-Robotics-Book/', '495'),
    exact: true
  },
  {
    path: '/Humanoid-Robotics-Book/',
    component: ComponentCreator('/Humanoid-Robotics-Book/', '327'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
