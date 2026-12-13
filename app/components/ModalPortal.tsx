'use client';

import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';

/**
 * Renders a modal overlay into <body> instead of where it sits in the tree.
 *
 * A `position: fixed` overlay is laid out against its nearest ancestor that
 * has a transform/filter/will-change, not the viewport, and is clipped by that
 * ancestor's `overflow: hidden`. Modals opened from inside a `.card` were
 * squeezed into the card's box (Activate on the customer page, 2026-12-12:
 * the Activate button was off-screen on phones and taps hit the page behind).
 * Portalling to <body> takes the overlay out of every such ancestor.
 *
 * Only mount this for an open modal (client-side state), so the SSR fallback
 * of rendering in place is never hit in practice.
 */
export default function ModalPortal({ children }: { children: ReactNode }) {
  if (typeof document === 'undefined') return <>{children}</>;
  return createPortal(children, document.body);
}
