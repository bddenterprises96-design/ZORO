export const AUTH_STATE_CHANGED_EVENT = "my-store:auth-state-changed";

export function announceAuthStateChanged() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(AUTH_STATE_CHANGED_EVENT));
  }
}
