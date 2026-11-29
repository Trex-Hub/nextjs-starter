type ActionResult<T = null> =
  | { success: true; data: T }
  | { success: false; error: string };

/**
 * Turns a failed ActionResult back into a thrown Error, so TanStack Query
 * sees it in `onError`. Actions return errors instead of throwing because
 * Next.js hides thrown messages in production builds.
 */
const unwrap = <T>(result: ActionResult<T>) => {
  if (!result.success) {
    throw new Error(result.error);
  }
  return result.data;
};

export default unwrap;
export type { ActionResult };
