import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

export default function NavigationButtons({ previous, next }) {
  if (!previous && !next) {
    return null;
  }

  return (
    <div className="navigation-buttons margin-top--lg">
      <div className="row">
        {previous && (
          <div className={clsx('col', {'col--6': next})}>
            <Link to={useBaseUrl(previous.url)} className="button button--secondary button--lg">
              ← {previous.title}
            </Link>
          </div>
        )}
        
        {next && (
          <div className={clsx('col', {'col--6': previous, 'col--offset-6': !previous})}>
            <div className={clsx({'text--right': previous})}>
              <Link to={useBaseUrl(next.url)} className="button button--secondary button--lg">
                {next.title} →
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}