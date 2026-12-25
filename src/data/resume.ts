import type { SiteLink } from './links';

/** The links from the head of the resume page down to its sections, in the order of the page. */
export const resumeSectionLinks: SiteLink[] = [
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Languages', href: '#languages' },
];

/** A group of the technical skills, worded as in the CV. */
export interface SkillGroup {
  name: string;
  skills: string;
}

/** Every group of technical skills, in the order of the CV. */
export const skillGroups: SkillGroup[] = [
  {
    name: 'iOS & Apple platforms',
    skills:
      'Swift, SwiftUI, UIKit, Objective-C, Combine, RxSwift, Core Data, CoreLocation, Core Bluetooth / BLE, geofencing, WidgetKit, push notifications, accessibility (VoiceOver, Dynamic Type, contrast)',
  },
  {
    name: 'Android',
    skills:
      'Kotlin, Jetpack Compose, Material 3, Hilt, Retrofit, Moshi, RxJava, Gradle',
  },
  {
    name: 'Architecture & practices',
    skills:
      'MVVM, MVVM + Coordinators, unidirectional data flow (ReSwift), dependency injection (Swinject, Hilt), modularization, white-label SDK design and distribution, design systems, TDD, code review, Agile / Scrum, mentoring',
  },
  {
    name: 'Testing',
    skills:
      'XCTest, Quick, Nimble, snapshot testing (iOSSnapshotTestCase), BarricadeKit, JUnit, Mockito, XCUITest, test plans',
  },
  {
    name: 'Networking & data',
    skills:
      'GraphQL (Apollo iOS), REST, JSON, Apache Thrift, WebSockets, WebRTC, Alamofire, Moya, Core Data, SQLite, Realm, PostgreSQL, MySQL, Firebase',
  },
  {
    name: 'Tooling & CI/CD',
    skills:
      'Fastlane, CircleCI, GitHub Actions, Bitrise, Swift Package Manager, CocoaPods, SwiftLint, Sourcery, SwiftGen, App Store Connect, TestFlight, Sentry, Crashlytics, Mixpanel, Braze, AppsFlyer, Branch, Instruments, Charles Proxy, Git, Jira, Confluence',
  },
  {
    name: 'AI-assisted development',
    skills:
      'Claude Code (custom agents, skills and repo conventions), automated AI code review in CI, Cursor, Figma Connect',
  },
  {
    name: 'Earlier experience',
    skills:
      'Java (Java ME, JPA, Hibernate, Servlets/JSP), JavaScript, Node.js, SOAP/XML',
  },
];

/** The technologies of a position, under the label that the CV gives them. */
export interface TechnologyStack {
  label: string;
  technologies: string;
}

/** A job of the owner, worded as in the CV. */
export interface Position {
  title: string;
  company: string;
  datesAndPlace: string;
  /** HTML: the bold words of the CV in `<strong>` and its names of code in `<code>`. */
  achievements: string[];
  stacks: TechnologyStack[];
}

/** Every position of the CV, the latest first. */
export const positions: Position[] = [
  {
    title: 'Full-Stack Engineer (contract)',
    company: 'Small import and distribution company, Bolivia',
    datesAndPlace: 'Nov 2026 – Present',
    achievements: [
      "Building the company's operations system — container intake, landed costs, inventory, pricing and sales — as a React 19 + TypeScript progressive web app for desktop and phones, with a NestJS, Drizzle and PostgreSQL API, in a Turborepo monorepo with GitHub Actions CI.",
    ],
    stacks: [],
  },
  {
    title: 'Senior Mobile Engineer (iOS & Android)',
    company: 'Krasamo Inc. (client: Brilliant, smart home)',
    datesAndPlace: 'Sep 2025 – Sep 2026 · Remote',
    achievements: [
      'Started the Modes automation feature — Home, Away, Vacation and Night — and owned it from first commit through its first release: mode setup and editing, trigger configuration, scene generation, action suggestion tiles, and the validation rules that decide when a mode can run. Delivered on a decade-old codebase alongside a distributed team of ten-plus engineers.',
      'Shipped each Modes feature on <strong>both iOS and Android</strong>, keeping behaviour in parity across platforms: ~180 commits to the iOS app in Swift and ~140 to the Android app in Kotlin, including a dedicated <code>modes</code> Kotlin module with a matching unit-test suite.',
      'Built geofencing and presence detection flows — geolocation permission sync, presence alerts per sensor, motion-activated lighting, and presence-based mode deactivation — and migrated home geolocation off a legacy message bus onto GraphQL.',
      "Delivered the Brilliant Max subscription funnel: Stripe-backed upgrade and manage-plan flows, trial eligibility, Skip Free Trial, the Access Upgrade Program screen, a reusable onboarding carousel, the What's New release popup, and Mixpanel instrumentation across the whole funnel.",
      'Integrated third-party device ecosystems: Allegion smart locks over BLE mesh, Bluesound/BluOS and Sonos speakers, Honeywell thermostats, and Johnson Controls (Qolsys) security panels including passcode and arming-state handling.',
      'Diagnosed and fixed production stability issues, including Swinject dependency-injection EXC_BREAKPOINT crashes caused by concurrent container access on iOS 26, a WebRTC signalling-thread crash, and several state-corruption race conditions in mode setup.',
      'Contributed SwiftUI components to the shared BRL design system, wired to their Figma sources via Figma Connect to keep design and code in sync.',
      "Introduced the team's AI-assisted development tooling: wrote the repository's Claude Code agents for Swift review, test running, linting and reading Figma specs, and built with my team lead an <code>implement-screen</code> skill, the shared CLAUDE.md conventions file and an automated Claude review step in the GitHub Actions pipeline.",
      'Wrote Quick/Nimble specs alongside nearly every view model in the areas I owned, and took part in code review, release branching and version cuts on a two-week release train.',
      'Onboarded the engineer who took Modes over, pairing for a month so the feature and its conventions transferred cleanly on both platforms.',
    ],
    stacks: [
      {
        label: 'Stack (iOS)',
        technologies:
          'Swift, SwiftUI, UIKit, RxSwift, RxCombine, Moya, Swinject, GraphQL, Apache Thrift, WebRTC, GStreamer, Quick, Nimble, Mixpanel, Sentry, XCGLogger, Starscream, RxBluetoothKit, Nuke, CocoaPods, Fastlane, GitHub Actions, MVVM + Coordinators.',
      },
      {
        label: 'Stack (Android)',
        technologies:
          'Kotlin, Jetpack Compose, Material 3, Hilt, Retrofit, Moshi, RxJava, JUnit, Gradle.',
      },
    ],
  },
  {
    title: 'Senior iOS Developer',
    company: 'Unosquare (client: Stitch Fix)',
    datesAndPlace: 'Apr 2024 – Mar 2025 · Remote',
    achievements: [
      'Delivered the 2024 rebrand of the Stitch Fix consumer app — a 6,500-file, 45-module codebase — working across the Styling Hub, Style Tab, checkout and onboarding areas.',
      "Completed the remaining UIKit-to-SwiftUI migration in the Styling Hub, the feature that tracks a client's Fix through its lifecycle: shipment tracking, delivery dates, fix preview and checkout, built as composable server-driven modules on a store/view-model/action-handler pattern.",
      'Consumed and extended AlaMode, the shared design system, whose components render in both UIKit and SwiftUI modes behind a legacy/rebrand brand-expression flag so screens could migrate incrementally; fixed and adjusted components (progress tracker, bottom sheet, toggle) where the rebranded designs exposed gaps.',
      "Made the rebranded screens accessible to low-vision users: VoiceOver labels and grouping, full Dynamic Type support so layouts hold at the largest text sizes, and colour contrast that meets the new palette's requirements.",
      'Kept the test suite current as views were rebuilt, writing Quick and Nimble specs against the module test plans.',
      'Built with Xcode 15.4 while keeping compatibility back to iOS 16.0 for broad device support, and participated in code review and sprint planning.',
    ],
    stacks: [
      {
        label: 'Stack',
        technologies:
          'Swift, SwiftUI, UIKit, Combine, GraphQL, Apollo iOS, PromiseKit, Cloudinary, Lottie, Quick, Nimble, MVVM + Coordinators, Fastlane, CircleCI, Swift Package Manager.',
      },
    ],
  },
  {
    title: 'Senior iOS Engineer',
    company: 'SalsaMobi (client: Dosh, later acquired by Cardlytics)',
    datesAndPlace: 'Nov 2019 – Apr 2024 · Remote (Austin, TX)',
    achievements: [
      'Built the consumer app and white-label SDK for a card-linked cash-back and rewards platform, as one of the top contributors to a 19,000-commit codebase alongside a distributed team.',
      "Developed the <strong>Dosh Rewards SDK</strong> shipped to partner banks and apps: parallel SDK and first-party view containers so the same features render under each partner's branding, JWT-based partner authentication with its own analytics and failure events, an independent Fastlane release pipeline, and a generated public-interface snapshot test that catches breaking API changes before release.",
      "Owned the content feed — the app's main surface — including section and item layouts (grid, banner, vertical), configurable header styles, per-section theming driven by the backend, pull-to-refresh at section level, deep links that scroll to a specific section, and a map view of nearby offers with location-authorization state handling.",
      'Implemented cash-back potential, offer details, card-linking and add-card flows across a modular codebase split into DoshCore, DoshContentFeed, DoshCardManagement, DoshNetworking, DoshAnalytics and DoshInternalCardVaulting.',
      'Applied ReSwift for unidirectional data flow and MVVM with TDD, executing GraphQL queries and mutations through Apollo iOS against a schema shared with the web and Android clients.',
      'Wrote unit and snapshot tests throughout with Quick, Nimble and iOSSnapshotTestCase, and used BarricadeKit to drive a runtime-configurable local server for deterministic test scenarios.',
      "Shipped TestFlight betas and App Store releases through the team's Fastlane and CircleCI pipeline (beta deployment, screenshots, code signing); generated boilerplate and type-safe resources with Sourcery and SwiftGen; enforced conventions with SwiftLint.",
      'Built fast, data-driven lists with IGListKit and custom layouts with SnapKit on a large UIKit codebase, adopting SwiftUI for new screens from its first production-ready release.',
      'Handled localization, third-party integrations (Braze content cards, AppsFlyer, Branch deep links, Braintree, AWS Cognito) and accessibility, and took part in code review, estimation, sprint planning, demos and retrospectives.',
    ],
    stacks: [
      {
        label: 'Stack',
        technologies:
          'Swift, SwiftUI, UIKit, Combine, RxSwift, GraphQL, Apollo iOS, ReSwift, SnapKit, IGListKit, Kingfisher, PromiseKit, Quick, Nimble, iOSSnapshotTestCase, BarricadeKit, Fastlane, CircleCI, Sourcery, SwiftGen, SwiftLint, Braze, AppsFlyer, Branch, Braintree, AWS Cognito, Firebase Crashlytics, MVVM, TDD, CocoaPods, TestFlight.',
      },
    ],
  },
  {
    title: 'Senior Software Engineer',
    company: 'Zékiri',
    datesAndPlace: 'Nov 2017 – Nov 2019 · Cochabamba, Bolivia',
    achievements: [
      'Led a team of three developers across food-delivery and e-commerce projects, centred on a platform for ordering and delivery services.',
      'Built the iOS app in Swift and Objective-C following MVVM and TDD, with Firebase for remote configuration and Alamofire for web services.',
      'Ran code reviews, facilitated daily scrums and sprint planning, and led TestFlight beta phases.',
      'Took part in pair programming and architecture meetings to improve code quality and performance across several concurrent projects.',
    ],
    stacks: [
      {
        label: 'Stack',
        technologies:
          'Swift, Objective-C, UIKit, MVVM, TDD, Firebase, Alamofire, CocoaPods, TestFlight, Jira.',
      },
    ],
  },
  {
    title: 'Staff Software Engineer & Trainer',
    company: 'Jalasoft',
    datesAndPlace: 'Feb 2010 – Aug 2017 · Cochabamba, Bolivia',
    achievements: [
      'Built iOS apps across network monitoring, multi-tenant e-commerce and delivery route optimization, overseeing more than five client-facing and internal products — where my iOS career began, in Objective-C, and grew through UIKit and Swift as Apple released them.',
      'Redesigned a consumer retail app in Swift covering barcodes, weekly ads, accounts, coupons and purchase history, consuming REST, SOAP, JSON and XML services.',
      'Implemented image caching, push and local notifications and pull-to-refresh, profiled memory leaks with Instruments, and wrote XCTest suites following TDD.',
      'Served as a trainer in intermediate and advanced Java and in introductory object-oriented programming (Jala Foundation developer program, 2011–2013), and ran design and code reviews across the iOS and Android teams.',
    ],
    stacks: [
      {
        label: 'Stack',
        technologies:
          'Objective-C, Swift, UIKit, Core Data, MVVM, TDD, XCTest, Alamofire, RestKit, CocoaPods, TestFlight, Instruments, Java.',
      },
    ],
  },
  {
    title: 'Software Engineer',
    company: 'Kernel',
    datesAndPlace: 'Oct 2005 – Sep 2009 · Cochabamba, Bolivia',
    achievements: [
      'Joined straight out of university as one of the first engineers at a company founded by a group of classmates — my first professional role.',
      'Built a national ticketing system for a terrestrial transport company in Java and Java ME, from requirements through SQL, persistence and web components — and the start of the path into mobile.',
    ],
    stacks: [
      {
        label: 'Stack',
        technologies:
          'Java, Java ME, JMS, JDBC, JPA, Hibernate, Servlets, JSP, SQL, Ant.',
      },
    ],
  },
];

/** A degree or diploma of the owner, worded as in the CV. */
export interface Education {
  title: string;
  institution: string;
  dates: string;
  coursework?: string;
}

/** Every degree and diploma, in the order of the CV. */
export const education: Education[] = [
  {
    title:
      'MSc, Software Product Development with Artificial Intelligence (in progress)',
    institution:
      'Universidad Mayor de San Simón, Graduate School — Cochabamba, Bolivia',
    dates:
      '2025 – 2027 (expected) · 6 of 15 modules completed, 97.5/100 average · currently in module 7',
    coursework:
      'Coursework to date: innovation and design of AI software products · user-centred design (UX/UI) · rapid prototyping · product architecture and functional specifications · programming fundamentals and modern AI frameworks · integrating AI into software products · quality testing and validation of AI models.',
  },
  {
    title: "Bachelor's Degree (Licenciatura), Computer Science",
    institution: 'Universidad Mayor de San Simón, Cochabamba, Bolivia',
    dates: 'Coursework 2001 – 2005 · Thesis defended and degree conferred 2009',
  },
  {
    title:
      'Diploma in Teaching in Higher Education: Competency-Based Methodology',
    institution: 'Universidad Católica Boliviana "San Pablo"',
    dates: '2016',
  },
];

/** A language the owner speaks, worded as in the CV. */
export interface SpokenLanguage {
  name: string;
  level: string;
}

/** Every spoken language, in the order of the CV. */
export const spokenLanguages: SpokenLanguage[] = [
  { name: 'Spanish', level: 'Native' },
  {
    name: 'English',
    level:
      'Professional working proficiency (CEFR B2); six years working daily with US-based teams',
  },
];
