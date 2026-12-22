import type { ComponentType, RefObject } from 'react';
import { Chips } from './Chips';

/** One signature 3D scene per category. A scene goes from scattered (0) to settled (1). */
export const scenes: Record<'chips', ComponentType<{ progress: RefObject<number> }>> = { chips: Chips };
