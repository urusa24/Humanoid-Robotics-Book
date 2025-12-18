import React from 'react';
import clsx from 'clsx';
import styles from './HomepageFeatures.module.css';

const FeatureList = [
  {
    title: 'Physical AI Foundations',
    Svg: require('../../static/img/ai-icon.svg').default,
    description: (
      <>
        Learn about the intersection of artificial intelligence and physical systems,
        where embodiment shapes intelligent behavior in humanoid robots.
      </>
    ),
  },
  {
    title: 'Complete Robotics Pipeline',
    Svg: require('../../static/img/robot-icon.svg').default,
    description: (
      <>
        Understand the complete pipeline from perception to action: sensing, processing,
        decision making, and actuation in humanoid systems.
      </>
    ),
  },
  {
    title: 'Hands-on Learning',
    Svg: require('../../static/img/practice-icon.svg').default,
    description: (
      <>
        Each module includes practical exercises and examples to reinforce theoretical concepts.
      </>
    ),
  },
];

function Feature({Svg, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} alt={title} />
      </div>
      <div className="text--center padding-horiz--md">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}