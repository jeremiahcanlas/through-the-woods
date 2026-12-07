import { toaster } from "@/components/ui/Toaster";
import { COPY } from "@/data/copy";
import { signInAsGuest } from "@/lib/session";

/**
 * Signs the visitor in to the guest demo in one click and says what they can
 * do. Used by New Trail and Edit for signed-out visitors (DemoActionLink),
 * the prompt on create and edit pages opened while signed out, and the owner
 * login page for visitors who land there.
 */
export const startDemo = () => {
  signInAsGuest();
  toaster.create({ type: "success", ...COPY.login.welcomeGuest });
};
