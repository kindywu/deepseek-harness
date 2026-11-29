/** Models settings plugin configuration shared by the Host and Client faces; types only. */
import type { Volatile } from '@deepseek-ai/cordis'

/** Credential-onboarding choice; the browser receives it through its synced Config. */
export interface ModelsConfig {
  /** Offer the browser API-key step automatically when no native shell owns credential onboarding. */
  credentialOnboarding: Volatile<boolean>
  /**
   * Routes this profile removed from the Models page. A built-in provider is a
   * composition fact the page cannot delete, so removal records the decision
   * instead; the add card adds one back by clearing it from this list.
   */
  removedProviders: Volatile<string[]>
}
