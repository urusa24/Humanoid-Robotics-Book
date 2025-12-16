import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';

export default function ResourceDownload({ resources, title = 'Supplementary Resources' }) {
  if (!resources || resources.length === 0) {
    return null;
  }

  return (
    <div className={clsx('margin-vert--lg', 'resource-download-container')}>
      <h3>{title}</h3>
      <div className="resource-list">
        {resources.map((resource, index) => (
          <div key={index} className="resource-item margin-bottom--sm">
            <Link 
              to={resource.url} 
              className="resource-link button button--secondary button--sm"
              target="_blank"
              rel="noopener noreferrer"
            >
              {resource.icon && <span className="resource-icon">{resource.icon}</span>}
              {resource.title}
              <span className="file-size"> ({resource.size})</span>
            </Link>
            {resource.description && (
              <div className="resource-description">
                {resource.description}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}