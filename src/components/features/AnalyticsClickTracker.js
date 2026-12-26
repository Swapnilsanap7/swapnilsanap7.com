'use client';

import { useEffect } from 'react';
import { event } from '../../lib/config/analytics';

/**
 * Fires GA events for elements carrying data-track-event, so server
 * components (projects/about/resume pages) can be tracked without
 * becoming client components. Params come from data-track-* attributes:
 * data-track-location, data-track-project-name, data-track-destination,
 * data-track-cta-label, data-track-skill-name.
 */
export default function AnalyticsClickTracker() {
  useEffect(() => {
    const onClick = (e) => {
      const el = e.target.closest?.('[data-track-event]');
      if (!el) return;
      const d = el.dataset;
      const params = {};
      if (d.trackLocation) params.location = d.trackLocation;
      if (d.trackProjectName) params.project_name = d.trackProjectName;
      if (d.trackDestination) params.destination = d.trackDestination;
      if (d.trackCtaLabel) params.cta_label = d.trackCtaLabel;
      if (d.trackSkillName) params.skill_name = d.trackSkillName;
      event({
        action: d.trackEvent,
        category: 'engagement',
        label: params.project_name || params.destination || params.location || d.trackEvent,
        params,
      });
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);
  return null;
}
