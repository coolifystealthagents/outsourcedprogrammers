import { AcrClient } from './acr-client';
import Script from 'next/script';
import './globals.css';
import './refresh.css';
import type { Metadata } from 'next';
import "./site-chrome-fixes.css";

export const metadata: Metadata = { metadataBase: new URL('https://outsourcedprogrammers.com'), title: { default: 'Outsourced Programmers | Developer staffing guides', template: '%s | Outsourced Programmers' }, description: 'Plan an outsourced developer role around real tickets, code review, safe repository access, and clear release ownership.', icons: { icon: '/logo.svg', shortcut: '/logo.svg' }, openGraph: { title: 'Outsourced Programmers', description: 'Practical guides for scoping, onboarding, and reviewing outsourced programming work.', url: 'https://outsourcedprogrammers.com', siteName: 'Outsourced Programmers', type:'website' } };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang='en'><body>{children}<AcrClient/><Script id="acr-tracker-config" strategy="beforeInteractive">{`window.ACR_TRACKER_CONFIG={siteId:'outsourced-programmers',endpoint:'/ingest/track',debug:false,funnelSteps:[{path:'/contact-us',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/contact',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/thank-you',step:2,label:'Form Submitted',event:'funnel_form_submitted'},{path:'/thanks-whats-next',step:3,label:'Booking Confirmed',event:'funnel_booking_confirmed'}]};`}</Script><Script src="https://acrtracking.stealthagents.us/v1/tracker.js" strategy="afterInteractive"/>
        <Script
          id="databull-analytics"
          src="https://databull.stealthagents.us/js/script.js"
          data-website-id="dc_szl8lzusuqc4pp"
          data-domain="outsourcedprogrammers.com"
          strategy="afterInteractive"
        /><PostCoverAssets /></body></html>}

import PostCoverAssets from "./PostCoverAssets";
