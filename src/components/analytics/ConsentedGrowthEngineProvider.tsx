'use client'

import { GrowthEngineProvider } from '@growth-engine/sdk-client'
import { useConsent } from './consent-store'

/**
 * The Growth Engine SDK records clicks on email links in our own database, and does so unless told
 * not to. Here it does only while the visitor's choice is "Approve all"; without an analytics ID
 * there is no bar to approve in, so never. The SDK adds and removes its listener as this changes,
 * and the page inside is not rebuilt.
 */
export function ConsentedGrowthEngineProvider({ children }: { children: React.ReactNode }) {
	const { analytics } = useConsent()
	return <GrowthEngineProvider trackContactClicks={analytics === true}>{children}</GrowthEngineProvider>
}
