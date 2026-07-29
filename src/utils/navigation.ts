import { router } from "expo-router";

/**
 * Navigates back if a back stack exists, otherwise navigates to the given
 * fallback route. This ensures screens opened via deep links or push
 * notifications behave logically.
 */
export function safeBack(fallbackRoute: string = "/") {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace(fallbackRoute as any);
  }
}
