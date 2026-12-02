import { ViewTransition, type ReactNode } from "react";

/**
 * Wraps a page's content so route changes animate (see THEME.md, Motion).
 * The old page drifts up and dims; the new one
 * rises into place. Lives in each page.tsx, not the layout, because layouts
 * persist across navigations and would never enter or exit.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
