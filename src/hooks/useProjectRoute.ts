import { useState, useEffect, useRef, useCallback } from 'react';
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

  // Track whether the visitor opened the modal through internal navigation
  const hasNavigatedInternally = useRef(false);

  // Sync hash changes (including browser Back & Forward buttons)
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
    hasNavigatedInternally.current = true;
    window.location.hash = `${PROJECT_ROUTE_PREFIX}${slug}`;
  }, []);

  const closeProject = useCallback(() => {
    if (hasNavigatedInternally.current && window.history.length > 1) {
      // Internal navigation: safe to use history back
      window.history.back();
    } else {
      // Direct external landing: safely replace hash to #projects to avoid exiting site
      window.location.hash = '#projects';
      setActiveSlug(null);
    }
  }, []);

  const activeProject = activeSlug ? getProjectBySlug(activeSlug) || null : null;

  return {
    activeSlug,
    activeProject,
    openProject,
    closeProject,
  };
}
