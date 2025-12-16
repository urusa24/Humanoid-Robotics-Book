import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import { useDocsSidebar, useActiveDocContext } from '@docusaurus/theme-common';

export default function Breadcrumbs() {
  const location = useLocation();
  const { sidebar } = useDocsSidebar();
  const { activeDoc } = useActiveDocContext();

  if (!sidebar || !activeDoc) {
    return null;
  }

  // Find the path to the current document in the sidebar
  const findPathToDoc = (items, docId) => {
    for (const item of items) {
      if (item.type === 'doc' && item.docId === docId) {
        return [item];
      }
      
      if (item.type === 'category') {
        const path = findPathToDoc(item.items, docId);
        if (path.length) {
          return [item, ...path];
        }
      }
    }
    return [];
  };

  const path = findPathToDoc(sidebar, activeDoc.id);

  if (path.length === 0) {
    return null;
  }

  return (
    <nav className="breadcrumbs" aria-label="breadcrumbs">
      <ul className="breadcrumbs__items">
        {path.map((item, index) => (
          <li key={index} className="breadcrumbs__item">
            {index === path.length - 1 ? (
              <span className="breadcrumbs__link breadcrumbs__link--active">
                {item.label || item.title}
              </span>
            ) : (
              <Link
                to={item.href || `#${item.label || item.title}`}
                className="breadcrumbs__link"
              >
                {item.label || item.title}
              </Link>
            )}
            {index < path.length - 1 && (
              <span className="breadcrumbs__separator">›</span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}