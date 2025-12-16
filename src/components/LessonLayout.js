import React from 'react';
import clsx from 'clsx';
import { PageMetadata, useDocsSidebar } from '@docusaurus/theme-common';
import { useLocation } from '@docusaurus/router';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import NavigationButtons from './NavigationButtons';
import Breadcrumbs from './Breadcrumbs';

export default function LessonLayout({
  children,
  toc,
  title,
  description,
  learnOutcomes,
  lessonContent,
  exercises
}) {
  const location = useLocation();
  const { sidebar } = useDocsSidebar();
  const isDocsSidebar = location.pathname.includes('/docs/');

  // Find current doc and its next/previous siblings
  let previous = null;
  let next = null;

  if (isDocsSidebar) {
    // Flatten the sidebar structure to find the current doc and its neighbors
    const flatDocs = [];

    const flattenSidebar = (items) => {
      items.forEach(item => {
        if (item.type === 'category') {
          flattenSidebar(item.items);
        } else {
          flatDocs.push(item);
        }
      });
    };

    if (sidebar) {
      flattenSidebar(sidebar);

      const currentIndex = flatDocs.findIndex(item =>
        location.pathname.includes(item.docId || item.href)
      );

      if (currentIndex > -1) {
        previous = currentIndex > 0 ? flatDocs[currentIndex - 1] : null;
        next = currentIndex < flatDocs.length - 1 ? flatDocs[currentIndex + 1] : null;
      }
    }
  }

  return (
    <>
      <PageMetadata title={title} description={description} />
      <Layout wrapperClassName="lesson-wrapper">
        <div className="container margin-vert--lg">
          <div className="row">
            <main className={clsx('col', {'col--8': toc})}>
              <div className="padding-horiz--lg">
                {/* Breadcrumbs for chapter/lesson hierarchy */}
                <Breadcrumbs />

                {title && (
                  <header>
                    <Heading as="h1" className="margin-bottom--lg">
                      {title}
                    </Heading>
                  </header>
                )}

                {learnOutcomes && learnOutcomes.length > 0 && (
                  <section className="learning-outcomes margin-bottom--lg">
                    <h3>Learning Outcomes</h3>
                    <ul>
                      {learnOutcomes.map((outcome, index) => (
                        <li key={index}>{outcome}</li>
                      ))}
                    </ul>
                  </section>
                )}

                {lessonContent && (
                  <section className="lesson-content">
                    {lessonContent}
                  </section>
                )}

                {children}

                {exercises && exercises.length > 0 && (
                  <section className="lesson-exercises margin-top--lg">
                    <h3>Exercises</h3>
                    {exercises.map((exercise, index) => (
                      <div key={index} className="margin-bottom--md">
                        <p><strong>{exercise.title}:</strong> {exercise.description}</p>
                      </div>
                    ))}
                  </section>
                )}

                {/* Navigation buttons for previous and next lessons */}
                <NavigationButtons previous={previous} next={next} />
              </div>
            </main>

            {toc && (
              <div className="col col--2">
                <div className="border-left--thin padding-left--lg">
                  <div className="table-of-contents table-of-contents__left-border">
                    {toc}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Layout>
    </>
  );
}