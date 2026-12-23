import { useState, useEffect, useCallback } from 'react';
import { getProjectBySlug, ProjectEntry } from '../collections/projects';

export interface ProjectRouteState {
  activeSlug: string | null;
  activeProject: ProjectEntry | null;
  openProject: (slug: string) => void;
  closeProject: () => void;
}

const PROJECT_ROUTE_PREFIX = '#/projects/';

export function useProjectRoute(): ProjectRouteState {
  const [activeSlug, setActiveSlug] = useState<string | null>(() => {
    const hash = window.location.hash;
    if (hash.startsWith(PROJECT_ROUTE_PREFIX)) {
      return hash.substring(PROJECT_ROUTE_PREFIX.length).trim();
    }
    return null;
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith(PROJECT_ROUTE_PREFIX)) {
        const slug = hash.substring(PROJECT_ROUTE_PREFIX.length).trim();
        setActiveSlug(slug);
      } else {
        setActiveSlug(null);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  const openProject = useCallback((slug: string) => {
    window.history.pushState(null, '', `${window.location.pathname}${window.location.search}${PROJECT_ROUTE_PREFIX}${slug}`);
    setActiveSlug(slug);
  }, []);

  const closeProject = useCallback(() => {
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#projects`);
    setActiveSlug(null);
  }, []);

  const activeProject = activeSlug ? getProjectBySlug(activeSlug) || null : null;

  return {
    activeSlug,
    activeProject,
    openProject,
    closeProject,
  };
}
