import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

type TestingGuideData = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  tagline: string;
  body: { heading: string; content: string }[];
  keyTakeaways: string[];
  relatedLinks: { label: string; href: string }[];
  faq: { q: string; a: string }[];
};

const guides: Record<string, TestingGuideData> = {
  "playwright-test-cases-active-workspace": {
    metaTitle: "Playwright Test Cases for Active Workspace | Tattva PLM",
    metaDescription:
      "Building Playwright test cases for Teamcenter Active Workspace — login, search, BOM, and workflow coverage patterns for reliable automated regression.",
    h1: "Playwright Test Cases for Active Workspace",
    tagline: "What a comprehensive Playwright suite for AWC actually needs to cover.",
    body: [
      {
        heading: "Why AWC needs purpose-built test cases",
        content:
          "Active Workspace is a dynamically rendered, configuration-driven web client — its DOM structure shifts based on user role, declarative UI configuration, and data state. Generic web automation test cases written against static selectors break constantly against AWC. Reliable Playwright suites for AWC are built around stable data-test attributes and role-aware locators, not brittle CSS paths.",
      },
      {
        heading: "Core coverage areas",
        content:
          "A baseline AWC Playwright suite covers five areas: authentication and session handling, global search and saved searches, BOM tree navigation and structure editing, workflow task execution (sign-off, routing, attachments), and document/CAD viewer interaction. Each area needs both happy-path and permission-boundary test cases — testing that a role without edit rights correctly cannot edit is as important as testing that one with rights can.",
      },
      {
        heading: "Handling AWC's async rendering",
        content:
          "AWC loads data asynchronously through multiple AJAX calls per panel. Playwright's auto-waiting handles most of this, but BOM tree expansion and search result population need explicit wait conditions tied to network idle or specific API response patterns rather than fixed timeouts — fixed timeouts are the single biggest source of flaky AWC test suites.",
      },
      {
        heading: "Data setup and teardown",
        content:
          "Test cases need a consistent TC data fixture — known items, BOMs, and workflow states that don't change between runs. We typically provision this through TC SOA API calls in test setup/teardown rather than UI-driven creation, which keeps tests fast and avoids cascading failures when an earlier UI-driven setup step breaks.",
      },
    ],
    keyTakeaways: [
      "Use stable data-test attributes and role-aware locators, not brittle CSS selectors, against AWC's dynamic DOM",
      "Cover both happy-path and permission-boundary cases for every workflow action",
      "Tie waits to network idle or specific API responses — fixed timeouts cause flaky AWC suites",
      "Provision test data via TC SOA API in setup/teardown, not through the UI",
    ],
    relatedLinks: [
      { label: "Playwright AWC Testing", href: "/solutions/playwright-active-workspace" },
      { label: "PLM Engineering Testing", href: "/solutions/plm-engineering-testing" },
      { label: "Active Workspace Module", href: "/modules/active-workspace" },
    ],
    faq: [
      {
        q: "How many Playwright test cases does a typical AWC regression suite need?",
        a: "A baseline suite covering the five core areas (auth, search, BOM, workflow, viewer) for a single role typically runs 40–80 test cases. Multi-role coverage and customization-specific panels add proportionally — most production suites land between 150–400 test cases.",
      },
      {
        q: "Can Playwright test the AWC 3D viewer (JT visualization)?",
        a: "Playwright can verify that the viewer panel loads, the canvas renders, and toolbar controls respond, but pixel-level rendering correctness inside the WebGL canvas requires visual regression tooling layered on top of Playwright screenshots, not Playwright's DOM-based assertions alone.",
      },
    ],
  },

  "regression-testing-teamcenter": {
    metaTitle: "Regression Testing for Teamcenter Upgrades | Tattva PLM",
    metaDescription:
      "Building a regression test strategy for Teamcenter upgrades and configuration changes — what to cover, automation scope, and risk-based prioritization.",
    h1: "Regression Testing for Teamcenter",
    tagline: "Catching what breaks when TC configuration or version changes.",
    body: [
      {
        heading: "Why TC regression testing is different",
        content:
          "Teamcenter regression risk concentrates in three areas: BMIDE data model changes (which can silently affect existing workflows), upgrade-induced API and UI behavior changes, and integration touchpoints (ERP, CAD, MES) that depend on TC's exact data shape. A regression suite that only tests UI clicks misses the integration-layer breakage that causes the most production incidents.",
      },
      {
        heading: "Risk-based test prioritization",
        content:
          "Not every TC workflow needs equal regression coverage. We prioritize by business impact and change frequency: BOM and change management workflows (highest business impact, tested every release), reporting and search (medium impact, tested per major version), and rarely-used administrative screens (low priority, smoke-tested only). This prioritization keeps regression suites maintainable as they grow.",
      },
      {
        heading: "Automating the regression layers",
        content:
          "Effective TC regression combines three automation layers: Playwright for AWC UI flows, SOA/ITK-level API tests for business logic that bypasses the UI, and integration tests that validate data correctly reaches SAP/Oracle/MES after a TC transaction. Relying on UI tests alone leaves the API and integration layers unvalidated.",
      },
      {
        heading: "Running regression on every BMIDE change",
        content:
          "The highest-value practice we implement for clients is running an automated regression pass as a required gate before any BMIDE change is promoted to production — catching data model regressions in minutes rather than discovering them when users report broken workflows days later.",
      },
    ],
    keyTakeaways: [
      "Integration-layer regression matters as much as UI regression — UI-only suites miss production incidents",
      "Prioritize regression coverage by business impact and change frequency, not uniform coverage everywhere",
      "Combine UI (Playwright), API (SOA/ITK), and integration test layers for real coverage",
      "Gate every BMIDE promotion to production behind an automated regression pass",
    ],
    relatedLinks: [
      { label: "Test Lab Setup", href: "/solutions/test-lab" },
      { label: "Azure DevOps for TC", href: "/solutions/azure-devops" },
      { label: "TC Upgrade Services", href: "/solutions/teamcenter-upgrade-services" },
    ],
    faq: [
      {
        q: "How long does a full Teamcenter regression suite take to run?",
        a: "A comprehensive suite (UI + API + integration layers) typically runs 30–90 minutes depending on parallelization. We design suites to run in CI within a 20-minute target by splitting across parallel workers, reserving full sequential runs for nightly or pre-release gates.",
      },
    ],
  },

  "performance-testing-teamcenter": {
    metaTitle: "Performance Testing Teamcenter & Active Workspace | Tattva PLM",
    metaDescription:
      "Load and performance testing for Teamcenter and Active Workspace — concurrent user simulation, BOM load benchmarks, and capacity planning before go-live.",
    h1: "Performance Testing for Teamcenter",
    tagline: "Finding capacity limits before your users do.",
    body: [
      {
        heading: "Why performance testing must precede go-live",
        content:
          "TC performance under test-environment load (typically a handful of concurrent testers) tells you almost nothing about production behavior under hundreds of concurrent users. Performance testing simulates realistic concurrent load — login spikes at shift start, BOM-heavy operations during design reviews, and bulk operations during change board cycles — to find capacity limits before they surface as production outages.",
      },
      {
        heading: "What to load-test",
        content:
          "Priority load-test scenarios: concurrent login during shift-start windows, large BOM expansion and rollup operations, concurrent CAD check-in during peak design activity, and AWC search under realistic data volume. Each scenario needs a defined pass/fail threshold (e.g., 'BOM expansion for a 2000-line assembly completes in under 5 seconds for 95% of requests under 100 concurrent users') agreed before testing begins.",
      },
      {
        heading: "Tooling and approach",
        content:
          "We use JMeter or k6 for API-layer load generation against TC's SOA services, combined with Playwright-driven browser sessions for realistic AWC UI load that captures rendering and network behavior a pure API load test misses. Database and application server resource monitoring (CPU, memory, connection pool saturation) runs in parallel to identify the actual bottleneck tier.",
      },
      {
        heading: "Capacity planning output",
        content:
          "Performance testing produces a capacity model: the relationship between concurrent users and response time at current infrastructure sizing. This model directly informs infrastructure sizing decisions and identifies the specific tuning interventions (JVM heap, database indexing, connection pooling) needed before go-live, rather than guessing at infrastructure requirements.",
      },
    ],
    keyTakeaways: [
      "Test-environment behavior with a handful of users tells you nothing about production load behavior",
      "Define explicit pass/fail thresholds per scenario before testing begins",
      "Combine API-layer load tools (JMeter/k6) with Playwright-driven browser sessions for realistic coverage",
      "Output should be a capacity model that informs infrastructure sizing, not just a pass/fail report",
    ],
    relatedLinks: [
      { label: "PLM Engineering Testing", href: "/solutions/plm-engineering-testing" },
      { label: "Performance Tuning", href: "/topics/teamcenter-performance-tuning" },
      { label: "Test Lab Setup", href: "/solutions/test-lab" },
    ],
    faq: [
      {
        q: "How many concurrent users should we load-test for?",
        a: "Test at your expected peak concurrent load plus a 30–50% safety margin, not your average daily user count. Shift-start logins and design-review-driven BOM activity create peaks well above average — sizing for average load is the most common performance testing mistake.",
      },
    ],
  },

  "uat-checklist-teamcenter": {
    metaTitle: "UAT Checklist for Teamcenter Go-Live | Tattva PLM",
    metaDescription:
      "User acceptance testing checklist for Teamcenter PLM go-live. Scenario design, sign-off criteria, and how to get genuine end-user participation in UAT.",
    h1: "UAT Checklist for Teamcenter",
    tagline: "What real user acceptance testing looks like before a TC go-live.",
    body: [
      {
        heading: "Why UAT fails when it's run by the wrong people",
        content:
          "The single most common UAT failure mode is having the implementation or PLM team execute test scripts on behalf of end users, rather than having actual engineers, manufacturing planners, and quality staff run the scenarios themselves. UAT exists to validate that the system works for real users doing real tasks — proxy testing by the project team doesn't validate that.",
      },
      {
        heading: "Scenario design",
        content:
          "UAT scenarios should be written as end-to-end business tasks ('release a new part revision through the full change workflow and confirm it appears correctly in ERP'), not isolated feature checks. Scenario-based UAT surfaces integration and workflow gaps that feature-by-feature testing misses, because real work spans multiple TC modules in sequence.",
      },
      {
        heading: "Sign-off criteria",
        content:
          "Define explicit sign-off criteria before UAT starts: what percentage of scenarios must pass without workaround, what defect severity is acceptable to carry into go-live with a documented workaround, and who has authority to grant go-live approval despite open issues. Without these defined upfront, UAT sign-off becomes a subjective negotiation under schedule pressure.",
      },
      {
        heading: "Getting genuine end-user participation",
        content:
          "End users participate seriously in UAT when they understand it's their last chance to catch problems before go-live, and when their manager has explicitly allocated their time for it. Schedule UAT sessions as calendared commitments, not 'whenever you have time' — informal scheduling is the most common reason UAT gets compressed or skipped under deadline pressure.",
      },
    ],
    keyTakeaways: [
      "UAT must be executed by actual end users, not the implementation team acting as proxies",
      "Write scenarios as end-to-end business tasks spanning modules, not isolated feature checks",
      "Define sign-off criteria — pass rate, acceptable defect severity, approval authority — before UAT starts",
      "Calendar UAT sessions as committed time, not informal availability",
    ],
    relatedLinks: [
      { label: "PLM Engineering Testing", href: "/solutions/plm-engineering-testing" },
      { label: "Go-Live Support", href: "/topics/teamcenter-go-live-support" },
      { label: "PLM Implementation Checklist", href: "/topics/plm-implementation-checklist" },
    ],
    faq: [
      {
        q: "How many end users should participate in Teamcenter UAT?",
        a: "Include at least one representative from every user role and department touching the system — engineering, manufacturing, quality, purchasing. For mid-market deployments this is typically 8–15 participants; large multi-site programs need representation from each site.",
      },
    ],
  },

  "test-automation-framework-teamcenter": {
    metaTitle: "Test Automation Framework for Teamcenter | Tattva PLM",
    metaDescription:
      "Designing a maintainable test automation framework for Teamcenter and Active Workspace — architecture, page objects, data fixtures, and CI integration.",
    h1: "Test Automation Framework for Teamcenter",
    tagline: "Building automation that survives BMIDE changes instead of breaking on every release.",
    body: [
      {
        heading: "Why generic test frameworks fall short for TC",
        content:
          "Generic Playwright or Selenium boilerplate doesn't account for TC-specific realities: configuration-driven UI that varies by role and BMIDE customization, SOA APIs that need TC session token handling, and test data that must reflect a valid item/revision/workflow state rather than arbitrary mock data. A TC-aware framework saves significant rework versus adapting a generic one piecemeal.",
      },
      {
        heading: "Architecture layers",
        content:
          "A maintainable framework separates four layers: page objects/components (AWC panel abstractions), a TC API client layer (SOA calls for data setup and assertions), test data fixtures (known-good item/BOM/workflow states provisioned per suite), and the test specifications themselves. Keeping these layers separate means a BMIDE change that affects the UI only requires updating page objects, not rewriting test logic.",
      },
      {
        heading: "Data fixture strategy",
        content:
          "Rather than relying on production-like data dumps (which drift out of sync with test expectations), we provision fixtures through scripted TC SOA calls at suite startup — creating exactly the items, revisions, and workflow states each test needs, then tearing them down afterward. This makes tests deterministic and independent of any shared test environment's changing state.",
      },
      {
        heading: "CI integration",
        content:
          "The framework should run identically in a developer's local environment and in Azure DevOps CI — same configuration, same test data provisioning, different only in the TC environment URL it targets. This consistency is what makes a 'tests pass locally but fail in CI' problem rare rather than routine.",
      },
    ],
    keyTakeaways: [
      "TC-aware framework architecture saves significant rework versus adapting generic Playwright/Selenium boilerplate",
      "Separate page objects, API client layer, fixtures, and specs so BMIDE changes don't ripple through test logic",
      "Provision test data via scripted TC SOA calls, not production data dumps",
      "Framework should run identically locally and in CI — same config, different target environment only",
    ],
    relatedLinks: [
      { label: "Playwright AWC Testing", href: "/solutions/playwright-active-workspace" },
      { label: "DevOps Consultation", href: "/solutions/devops-consultation" },
      { label: "YAML Pipeline Config", href: "/solutions/yaml-pipeline" },
    ],
    faq: [
      {
        q: "Should we build our own TC test framework or use an off-the-shelf one?",
        a: "We build TC-specific frameworks on top of Playwright (open-source, well-supported) rather than buying a proprietary TC test tool — this keeps you free of vendor lock-in while still getting the TC-aware abstractions you need, since the abstraction layer is what's missing, not the underlying test runner.",
      },
    ],
  },

  "functional-testing-bmide": {
    metaTitle: "Functional Testing for BMIDE Customizations | Tattva PLM",
    metaDescription:
      "Functional test design for BMIDE data model changes — item types, attributes, workflows, and ACLs. Catching configuration defects before production.",
    h1: "Functional Testing for BMIDE Customizations",
    tagline: "Validating that BMIDE changes actually do what they were designed to do.",
    body: [
      {
        heading: "What can go wrong in a BMIDE change",
        content:
          "BMIDE changes — new item types, attribute additions, ACL modifications, workflow template edits — can fail in subtle ways that aren't visible from the BMIDE editor itself: a new mandatory attribute that breaks existing automated integrations expecting the old schema, an ACL rule that unintentionally over-restricts a role, or a workflow change that breaks an in-flight process for items already partway through the old workflow.",
      },
      {
        heading: "Test design for data model changes",
        content:
          "Functional tests for item type and attribute changes should cover: creating new items of the changed type, editing existing items of types that inherited the change, attribute validation rules (required, format, range), and downstream effects on any saved search, report, or BMIDE-generated UI panel that displays the changed type.",
      },
      {
        heading: "Test design for ACL changes",
        content:
          "ACL functional tests must verify both the intended restriction (a role that should be blocked is blocked) and the unintended consequence (every other role that should retain access still has it). Testing only the intended change and skipping the negative/regression check on unrelated roles is how ACL changes silently lock out unrelated user groups.",
      },
      {
        heading: "Test design for workflow changes",
        content:
          "Workflow template changes need testing against both newly-started process instances and items already in-flight on the prior workflow version — TC's behavior for in-flight processes when the underlying template changes is a common source of stuck or orphaned workflow tasks if not explicitly tested.",
      },
    ],
    keyTakeaways: [
      "Test downstream effects (integrations, saved searches, reports) of attribute changes, not just the attribute itself",
      "ACL testing must verify the intended restriction and confirm unrelated roles retain access",
      "Test workflow changes against in-flight process instances, not only newly-started ones",
      "Functional testing should be a required gate before any BMIDE change reaches production",
    ],
    relatedLinks: [
      { label: "BMIDE Customization", href: "/solutions/bmide-customization" },
      { label: "Regression Testing", href: "/testing/regression-testing-teamcenter" },
      { label: "Azure DevOps for TC", href: "/solutions/azure-devops" },
    ],
    faq: [
      {
        q: "How do you test BMIDE changes without affecting production data?",
        a: "All functional testing runs in a dedicated, production-equivalent test environment with its own database and BMIDE template, promoted to production only after the full functional and regression suite passes — see our Test Lab service for how this environment is structured.",
      },
    ],
  },

  "integration-testing-teamcenter-sap": {
    metaTitle: "Integration Testing for Teamcenter-SAP | Tattva PLM",
    metaDescription:
      "Integration testing strategy for Teamcenter-SAP data flows — BOM transfer, material master sync, and ECO-triggered transactions. Test design and validation rules.",
    h1: "Integration Testing for Teamcenter-SAP",
    tagline: "Validating that data actually arrives correctly on the other side of the integration.",
    body: [
      {
        heading: "Why integration tests are different from unit tests",
        content:
          "A TC-SAP integration test isn't validating either system in isolation — it's validating that a transaction originating in TC (a released ECO, a new item, a BOM change) produces the correct, complete result in SAP, including all the transformation logic in between (material type mapping, BOM explosion rules, unit of measure conversion). Testing TC and SAP separately misses exactly the failures that occur at the integration boundary.",
      },
      {
        heading: "Test scenario design",
        content:
          "Effective integration test scenarios trace a transaction end-to-end: release an ECO in TC with a defined set of affected items, and assert specific expected outcomes in SAP — material master fields, BOM structure, and any triggered downstream SAP process (like MRP run eligibility). Each scenario should test both the standard case and edge cases like ECOs affecting items already referenced in open SAP production orders.",
      },
      {
        heading: "Test data and environment isolation",
        content:
          "Integration testing requires both TC and SAP test/QA environments connected by the same integration middleware configuration used in production — testing against a TC test environment connected to SAP production is never acceptable, and a common mistake under schedule pressure when a dedicated SAP test environment isn't readily available.",
      },
      {
        heading: "Automating integration test execution",
        content:
          "We automate integration tests by triggering the TC-side transaction via SOA API calls, then polling or querying the SAP side via RFC/BAPI calls to assert the expected result — this end-to-end automation can run as part of the same CI pipeline that runs UI and functional tests, rather than as a separate manual validation step.",
      },
    ],
    keyTakeaways: [
      "Integration tests validate the transformation logic at the boundary, not either system in isolation",
      "Trace real transactions end-to-end and assert specific expected results on the receiving system",
      "Never test against a production instance of either connected system — use isolated test/QA pairs",
      "Automate via SOA calls (TC side) and RFC/BAPI calls (SAP side) for CI-integrated execution",
    ],
    relatedLinks: [
      { label: "SAP Integration", href: "/solutions/teamcenter-sap-integration" },
      { label: "Test Lab Setup", href: "/solutions/test-lab" },
      { label: "Azure DevOps for TC", href: "/solutions/azure-devops" },
    ],
    faq: [
      {
        q: "What's the most commonly missed integration test scenario for TC-SAP?",
        a: "ECOs affecting items already referenced in open SAP production orders or active MRP runs — this edge case is frequently missed in scenario design but is exactly the kind of transaction that causes real production incidents when handled incorrectly.",
      },
    ],
  },

  "smoke-testing-teamcenter-upgrade": {
    metaTitle: "Smoke Testing for Teamcenter Upgrades | Tattva PLM",
    metaDescription:
      "Designing a smoke test suite for Teamcenter version upgrades — fast, high-confidence checks to run immediately after each upgrade step.",
    h1: "Smoke Testing for Teamcenter Upgrades",
    tagline: "Fast, high-confidence checks that catch upgrade-breaking issues immediately.",
    body: [
      {
        heading: "Purpose of a smoke suite in an upgrade",
        content:
          "A TC upgrade involves multiple sequential steps — database schema migration, application server version update, AWC redeployment, integration middleware version alignment. A smoke test suite runs after each step to confirm basic system health before proceeding to the next step, so failures are caught at the step that caused them rather than discovered only after the entire upgrade sequence completes.",
      },
      {
        heading: "What belongs in a smoke suite",
        content:
          "Smoke tests should be fast (under 5 minutes total) and cover the absolute basics: login succeeds, a known item can be opened and its BOM displays correctly, a simple workflow task can be completed, AWC loads without console errors, and the SOA API responds to a basic query. Smoke tests are deliberately shallow — depth is the regression suite's job, not the smoke suite's.",
      },
      {
        heading: "Automating smoke tests for upgrade gates",
        content:
          "We script smoke suites to run automatically via the Azure DevOps pipeline immediately after each upgrade step deploys to the test environment, with the pipeline halting and alerting the team if any smoke test fails — rather than relying on someone remembering to manually click through the system after each step.",
      },
      {
        heading: "Smoke testing in production after go-live",
        content:
          "The same smoke suite (pointed at production) should run immediately after the production upgrade cutover, before users are let back into the system — this is the fastest possible signal that the upgrade succeeded or that rollback needs to be triggered, well before the first user logs in and discovers a problem manually.",
      },
    ],
    keyTakeaways: [
      "Smoke tests are deliberately shallow and fast — under 5 minutes — to gate each upgrade step quickly",
      "Run smoke tests after every individual upgrade step, not just at the end of the full sequence",
      "Automate smoke suite execution in the CI pipeline so failures halt progression automatically",
      "Run the same smoke suite against production immediately after cutover, before users return",
    ],
    relatedLinks: [
      { label: "TC Upgrade Services", href: "/solutions/teamcenter-upgrade-services" },
      { label: "Test Lab Setup", href: "/solutions/test-lab" },
      { label: "Regression Testing", href: "/testing/regression-testing-teamcenter" },
    ],
    faq: [
      {
        q: "What's the difference between a smoke test and a regression test for a TC upgrade?",
        a: "Smoke tests are a fast, shallow health check run after every upgrade step to catch obvious breakage immediately. Regression tests are deep, comprehensive coverage run before final go-live approval to catch subtle behavioral changes. You need both — smoke tests for speed during the upgrade sequence, regression for confidence before cutover.",
      },
    ],
  },

  "load-testing-active-workspace": {
    metaTitle: "Load Testing Active Workspace at Scale | Tattva PLM",
    metaDescription:
      "Load testing Teamcenter Active Workspace for concurrent user scale — browser session simulation, network behavior, and AWC-specific bottleneck diagnosis.",
    h1: "Load Testing Active Workspace",
    tagline: "AWC's many-small-requests architecture needs load testing designed around it.",
    body: [
      {
        heading: "Why AWC load testing differs from rich-client load testing",
        content:
          "Active Workspace makes far more individual HTTP/AJAX requests per user action than the TC rich client did — each panel render can trigger a dozen or more small API calls. Load testing AWC purely at the API layer with simple repeated single-endpoint calls misses the realistic pattern of many concurrent users each generating bursts of varied small requests, which stresses connection pooling and web server concurrency differently than rich-client load.",
      },
      {
        heading: "Simulating realistic browser sessions",
        content:
          "We combine API-layer load generation (k6 or JMeter, simulating the volume of backend calls) with a smaller number of real Playwright-driven browser sessions running concurrently, to capture actual rendering, JavaScript execution, and network waterfall behavior that pure API load tests can't see — the goal is validating the full request pattern a real user's browser actually generates.",
      },
      {
        heading: "Diagnosing AWC-specific bottlenecks",
        content:
          "AWC load test bottlenecks commonly show up in three places: the AWC web server's connection pool to the TC application server, FSC (File Service Cache) thumbnail/JT delivery under concurrent viewer load, and browser-side rendering performance on large search result sets. Diagnosing which tier is the actual bottleneck requires monitoring each tier independently during the load test, not just observing overall response time.",
      },
      {
        heading: "Setting realistic pass criteria",
        content:
          "Pass criteria should reflect actual user experience thresholds, not arbitrary technical targets — for example, '95% of panel loads complete within 3 seconds at expected peak concurrent load' is meaningful to stakeholders in a way that a generic server CPU utilization target isn't.",
      },
    ],
    keyTakeaways: [
      "AWC's many-small-requests pattern needs load testing designed around request volume, not just throughput",
      "Combine API-layer load tools with real Playwright browser sessions for realistic coverage",
      "Monitor AWC web server, FSC, and TC application server tiers independently to find the actual bottleneck",
      "Set pass criteria around user-experience thresholds, not arbitrary server metrics",
    ],
    relatedLinks: [
      { label: "Performance Testing", href: "/testing/performance-testing-teamcenter" },
      { label: "Active Workspace Module", href: "/modules/active-workspace" },
      { label: "Performance Tuning", href: "/topics/teamcenter-performance-tuning" },
    ],
    faq: [
      {
        q: "Does load testing AWC require a separate environment from functional testing?",
        a: "Yes — load testing should run against a production-equivalent environment sized like production, ideally during off-hours, since generating realistic concurrent load disrupts other testing activity happening on a shared lower-capacity test environment.",
      },
    ],
  },

  "test-data-management-teamcenter": {
    metaTitle: "Test Data Management for Teamcenter Testing | Tattva PLM",
    metaDescription:
      "Managing test data for Teamcenter test environments — fixture design, data masking for production clones, and keeping test data in sync with BMIDE changes.",
    h1: "Test Data Management for Teamcenter",
    tagline: "Good test data is the foundation every other testing layer depends on.",
    body: [
      {
        heading: "Why test data is harder for TC than for typical web apps",
        content:
          "TC test data isn't simple rows in a table — a valid test item needs a correct lifecycle state, valid BOM relationships, appropriate ACL context, and often an associated CAD dataset to be meaningful for testing. Generating this data ad-hoc through the UI is slow and itself a source of test setup errors; treating test data as a managed asset, not a byproduct of testing, is the difference between reliable and flaky test suites.",
      },
      {
        heading: "Scripted fixture generation",
        content:
          "We build scripted fixture generators using TC SOA API calls that create exactly the items, BOM structures, and workflow states a given test suite needs, run as a setup step before tests execute and torn down afterward — this makes test data deterministic and reproducible across environments and CI runs.",
      },
      {
        heading: "Production data clones for broader testing",
        content:
          "For exploratory testing, UAT, and performance testing that benefits from realistic data volume and variety, a masked clone of production data is more valuable than synthetic fixtures — but any production clone used in a non-production environment must have sensitive fields (customer data referenced in items, supplier pricing) masked or removed before use.",
      },
      {
        heading: "Keeping test data in sync with BMIDE changes",
        content:
          "When BMIDE changes add or modify attributes, existing test fixtures need updating to remain valid — a fixture generation script that hardcodes the old schema silently produces invalid test data after a schema change. Versioning fixture scripts alongside BMIDE configuration in the same Git repository keeps them from drifting out of sync.",
      },
    ],
    keyTakeaways: [
      "Treat test data as a managed, scripted asset — not something generated ad-hoc through the UI per test run",
      "Use scripted TC SOA fixture generation for deterministic, fast unit/functional test data",
      "Use masked production clones for exploratory, UAT, and performance testing that needs realistic variety",
      "Version fixture generation scripts alongside BMIDE configuration to avoid schema drift",
    ],
    relatedLinks: [
      { label: "Test Lab Setup", href: "/solutions/test-lab" },
      { label: "Platform Utilities", href: "/solutions/platform-utilities" },
      { label: "Test Automation Framework", href: "/testing/test-automation-framework-teamcenter" },
    ],
    faq: [
      {
        q: "How do you mask sensitive data in a production clone used for testing?",
        a: "We script field-level masking that replaces customer names, supplier pricing, and any PII-adjacent fields with realistic but fictional values, run automatically as part of the clone-and-refresh process — never as a manual one-time step that's easy to skip on a refresh.",
      },
    ],
  },

  "ci-cd-test-gates-teamcenter": {
    metaTitle: "CI/CD Test Gates for Teamcenter Pipelines | Tattva PLM",
    metaDescription:
      "Designing test gates in a Teamcenter CI/CD pipeline — which tests block deployment, which run async, and how to keep pipelines fast without sacrificing safety.",
    h1: "CI/CD Test Gates for Teamcenter",
    tagline: "Deciding what must pass before a BMIDE or AWC change reaches production.",
    body: [
      {
        heading: "The tension between speed and safety",
        content:
          "Running every test in the suite on every pipeline run makes deployments slow and discourages frequent, small changes — the opposite of what CI/CD is supposed to enable. The fix isn't fewer tests, it's deciding deliberately which tests gate the pipeline (block deployment on failure) versus which run informationally without blocking, based on risk and execution time.",
      },
      {
        heading: "A practical gating tier structure",
        content:
          "We typically structure gates in three tiers: smoke tests (under 5 minutes, always gate, run on every commit), functional/regression tests (10–30 minutes, gate on merge to a release branch), and full performance/load tests (30+ minutes, run nightly or pre-release, gate only the final production promotion). This keeps fast feedback for developers while still requiring deep validation before anything reaches production.",
      },
      {
        heading: "Handling flaky tests in a gate",
        content:
          "A flaky test that intermittently fails for reasons unrelated to the actual code change erodes trust in the entire gate — teams start ignoring failures, defeating the purpose. We track flaky test rates explicitly and quarantine (move to non-gating, informational status) any test exceeding a flakiness threshold until its root cause is fixed, rather than letting it block unrelated changes indefinitely.",
      },
      {
        heading: "YAML pipeline implementation",
        content:
          "In Azure DevOps YAML pipelines, gates are implemented as sequential stages with explicit dependsOn conditions — a stage only runs if the prior gating stage succeeded, and the pipeline run fails fast at the first failing gate rather than running all stages and reporting failures at the end.",
      },
    ],
    keyTakeaways: [
      "Decide deliberately which tests gate deployment vs. run informationally — don't gate on everything",
      "Structure gates in tiers: fast smoke (always), functional/regression (on merge), performance (pre-release)",
      "Track and quarantine flaky tests explicitly — they erode trust in the entire gating system if ignored",
      "Implement gates as sequential YAML pipeline stages with dependsOn conditions for fail-fast behavior",
    ],
    relatedLinks: [
      { label: "YAML Pipeline Config", href: "/solutions/yaml-pipeline" },
      { label: "Azure DevOps for TC", href: "/solutions/azure-devops" },
      { label: "DevOps Consultation", href: "/solutions/devops-consultation" },
    ],
    faq: [
      {
        q: "Should performance tests ever block a pipeline?",
        a: "Yes, but only at the final production promotion gate, not on every commit — performance tests are too slow to run on every change without crippling development velocity, but skipping them entirely before production risks shipping a performance regression undetected.",
      },
    ],
  },

  "cross-browser-testing-active-workspace": {
    metaTitle: "Cross-Browser Testing for Active Workspace | Tattva PLM",
    metaDescription:
      "Cross-browser test strategy for Teamcenter Active Workspace — which browsers matter, viewer compatibility, and Playwright's multi-browser execution.",
    h1: "Cross-Browser Testing for Active Workspace",
    tagline: "AWC's browser-based architecture means compatibility testing isn't optional.",
    body: [
      {
        heading: "Why cross-browser matters more for AWC than the rich client",
        content:
          "The TC rich client was a single Windows desktop application with one rendering engine to support. Active Workspace runs in whatever browser your organization standardizes on — and many manufacturing organizations support a mix of Chrome, Edge, and occasionally Firefox across different sites or departments due to IT policy variance. Each browser's JavaScript engine and WebGL implementation (relevant for the JT viewer) can behave subtly differently.",
      },
      {
        heading: "Prioritizing which browsers to test",
        content:
          "Rather than testing every browser equally, prioritize based on your organization's actual deployment: if IT policy mandates Edge for 95% of users, that's the primary test target with Chrome as secondary coverage — testing Firefox or Safari extensively when your organization doesn't deploy them is wasted effort better spent on deeper coverage of the browsers you actually use.",
      },
      {
        heading: "Playwright's multi-browser execution model",
        content:
          "Playwright runs the same test specifications against Chromium, Firefox, and WebKit engines through a single configuration, making true cross-browser execution a configuration change rather than a separate test-writing effort — the same AWC test suite can be parameterized to run against multiple browser engines in CI with minimal additional maintenance.",
      },
      {
        heading: "JT viewer-specific compatibility risk",
        content:
          "The AWC 3D viewer's WebGL rendering is the area most likely to show real cross-browser differences — viewer load time, rendering fidelity, and interaction responsiveness can vary meaningfully between browser WebGL implementations. This component deserves dedicated cross-browser attention beyond the general UI test suite.",
      },
    ],
    keyTakeaways: [
      "Prioritize cross-browser coverage based on your organization's actual browser deployment policy, not all browsers equally",
      "Playwright's multi-browser execution makes cross-browser testing a config change, not separate test-writing effort",
      "The JT viewer's WebGL rendering is the highest cross-browser compatibility risk area",
      "Don't invest heavily in browsers your organization doesn't actually deploy",
    ],
    relatedLinks: [
      { label: "Playwright Test Cases for AWC", href: "/testing/playwright-test-cases-active-workspace" },
      { label: "Test Automation Framework", href: "/testing/test-automation-framework-teamcenter" },
    ],
    faq: [
      {
        q: "Does Active Workspace officially support all major browsers?",
        a: "Siemens publishes a supported browser matrix for each AWC version, typically covering current versions of Chrome and Edge with more limited Firefox support. Always test against your organization's deployed browsers within that officially supported matrix, rather than assuming universal compatibility.",
      },
    ],
  },

  "api-testing-teamcenter-soa": {
    metaTitle: "API Testing for Teamcenter SOA Services | Tattva PLM",
    metaDescription:
      "Testing Teamcenter SOA and REST APIs directly — bypassing the UI to validate business logic, integration contracts, and custom service extensions.",
    h1: "API Testing for Teamcenter SOA Services",
    tagline: "Testing TC's business logic layer directly, without the UI in the way.",
    body: [
      {
        heading: "Why API-level testing matters for TC",
        content:
          "TC's SOA (Service-Oriented Architecture) services and REST APIs are what AWC, integrations, and custom applications actually call underneath the UI. Testing at this layer validates business logic and data contracts directly — faster to run than UI tests, and able to catch issues that UI testing alone misses, like an API response shape change that breaks an ERP integration even though AWC handles the change gracefully.",
      },
      {
        heading: "What to test at the API layer",
        content:
          "API test coverage should include: standard SOA service calls (create, query, modify item operations) with valid and invalid inputs, custom service extensions built for client-specific business logic, response schema validation (catching unintended breaking changes from upgrades or BMIDE modifications), and authentication/session token handling under various conditions.",
      },
      {
        heading: "Tooling for TC API testing",
        content:
          "We use Postman collections for exploratory and documentation-oriented API testing, with the same test logic ported to automated test code (TypeScript/Playwright API testing, or dedicated SOA client libraries) for CI execution — Postman is excellent for development and debugging but automated code-based tests are what actually run in the pipeline.",
      },
      {
        heading: "Contract testing for integrations",
        content:
          "For integrations that depend on TC's SOA response shape (ERP connectors, custom reporting tools), contract tests that specifically validate the response schema hasn't changed unexpectedly catch upgrade-induced breaking changes before they reach the consuming system — this is distinct from functional correctness testing and deserves its own dedicated test layer.",
      },
    ],
    keyTakeaways: [
      "API-layer testing catches integration-breaking issues that UI testing alone misses",
      "Cover standard SOA calls, custom service extensions, response schema validation, and auth handling",
      "Use Postman for exploration/documentation, automated code-based tests for CI execution",
      "Add dedicated contract tests for any integration depending on TC's SOA response shape",
    ],
    relatedLinks: [
      { label: "Postman Integration", href: "/integrations/postman" },
      { label: "Test Automation Framework", href: "/testing/test-automation-framework-teamcenter" },
      { label: "Integration Testing TC-SAP", href: "/testing/integration-testing-teamcenter-sap" },
    ],
    faq: [
      {
        q: "Can we test custom ITK services the same way as standard SOA services?",
        a: "Yes, if the custom service is exposed through a SOA wrapper, which is standard practice for client-built extensions. Raw ITK calls (server-side C++) are tested differently — typically through unit tests at the build/compile stage rather than runtime API testing.",
      },
    ],
  },

  "security-testing-teamcenter": {
    metaTitle: "Security Testing for Teamcenter PLM | Tattva PLM",
    metaDescription:
      "Security testing approach for Teamcenter — ACL boundary validation, authentication hardening, and protecting export-controlled or IP-sensitive product data.",
    h1: "Security Testing for Teamcenter",
    tagline: "Validating that your most sensitive product data is actually protected.",
    body: [
      {
        heading: "Why TC security testing is a specialized discipline",
        content:
          "Teamcenter stores an organization's most sensitive intellectual property — CAD designs, BOMs, and specifications often subject to export control (ITAR/EAR) or trade secret protection. Security testing here isn't generic web app penetration testing; it's specifically about validating that TC's ACL model, classification handling, and integration touchpoints correctly enforce who can see what, under every realistic access pattern.",
      },
      {
        heading: "ACL boundary testing",
        content:
          "ACL testing systematically verifies access boundaries: can a user outside the project team view restricted items through search results, related-item links, or report exports — channels that sometimes bypass the primary access check applied to direct item access. These indirect access paths are where ACL gaps are most commonly found.",
      },
      {
        heading: "Export control and classification validation",
        content:
          "For organizations subject to ITAR/EAR export control, testing must confirm that classification flags correctly restrict access by user nationality/citizenship status where required, and that this restriction holds across every access path — direct view, search, AWC panels, and any custom report or export function — not just the primary item detail screen.",
      },
      {
        heading: "Authentication and session security",
        content:
          "Testing should cover TC's authentication integration (AD/LDAP, SSO) for session timeout enforcement, concurrent session handling, and that API tokens used by integrations are scoped appropriately and rotated according to policy — integration service accounts with overly broad, never-rotated credentials are a common finding in TC security reviews.",
      },
    ],
    keyTakeaways: [
      "ACL testing must check indirect access paths (search, related links, reports), not just direct item access",
      "Export control classification restrictions must be validated across every access path, not just the primary one",
      "Integration service account credentials are a common security gap — check scope and rotation policy",
      "TC security testing is a specialized discipline distinct from generic web app penetration testing",
    ],
    relatedLinks: [
      { label: "Compliance Manager Module", href: "/modules/compliance-manager" },
      { label: "PLM Engineering Testing", href: "/solutions/plm-engineering-testing" },
    ],
    faq: [
      {
        q: "Does TC security testing replace a formal penetration test?",
        a: "No — TC-specific security testing (ACL, classification, integration credential review) complements but doesn't replace infrastructure-level penetration testing of the servers, network, and authentication systems TC runs on. Both are needed for a complete security posture.",
      },
    ],
  },

  "accessibility-testing-active-workspace": {
    metaTitle: "Accessibility Testing for Active Workspace | Tattva PLM",
    metaDescription:
      "Accessibility (WCAG) testing for Teamcenter Active Workspace — keyboard navigation, screen reader support, and what's realistic to fix in a configured AWC.",
    h1: "Accessibility Testing for Active Workspace",
    tagline: "What WCAG compliance actually looks like in a heavily configured AWC environment.",
    body: [
      {
        heading: "Why accessibility matters for AWC deployments",
        content:
          "Organizations with public-sector contracts, EU operations, or internal accessibility mandates need to validate Active Workspace against WCAG 2.1 AA standards — and because AWC's UI is significantly customized per organization through declarative configuration, out-of-box Siemens accessibility compliance doesn't guarantee compliance after your specific panel and workflow customizations are applied.",
      },
      {
        heading: "Keyboard navigation testing",
        content:
          "Test that every interactive element in your custom AWC panels — buttons, form fields, BOM tree nodes, workflow action controls — is reachable and operable via keyboard alone, without requiring mouse interaction. Custom panels built through AWC's configuration framework are the most likely place for keyboard navigation gaps to appear, since out-of-box AWC components are generally better tested for this than custom additions.",
      },
      {
        heading: "Screen reader compatibility",
        content:
          "Screen reader testing validates that ARIA labels and roles are correctly applied to custom panel content, not just relying on visual layout to convey meaning. Dynamically loaded content (search results populating asynchronously, BOM tree expansion) needs ARIA live region handling so screen reader users are informed when new content appears.",
      },
      {
        heading: "Realistic scope for remediation",
        content:
          "Full WCAG AA compliance across every custom AWC panel is a significant undertaking — we recommend prioritizing the workflows used by the broadest population first (search, BOM viewing, basic workflow actions) and treating less-used administrative panels as lower priority, rather than attempting uniform compliance across the entire configured surface area at once.",
      },
    ],
    keyTakeaways: [
      "Out-of-box AWC accessibility compliance doesn't guarantee compliance after custom panel configuration",
      "Test keyboard navigation specifically on custom panels — they're the most common gap location",
      "Validate ARIA live regions for asynchronously loaded content like search results and BOM expansion",
      "Prioritize remediation by usage breadth — common workflows first, administrative panels later",
    ],
    relatedLinks: [
      { label: "Active Workspace Customization", href: "/solutions/active-workspace-customization" },
      { label: "Playwright Test Cases for AWC", href: "/testing/playwright-test-cases-active-workspace" },
    ],
    faq: [
      {
        q: "Can Playwright automate WCAG accessibility checks?",
        a: "Playwright can be combined with axe-core to automate detection of many WCAG violations (missing labels, contrast issues, ARIA misuse) as part of the regular test suite, though manual screen-reader testing by someone experienced with assistive technology remains necessary to catch issues automated scanning misses.",
      },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(guides).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = guides[slug];
  if (!data) return {};
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: `${SITE_URL}/testing/${slug}` },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: `${SITE_URL}/testing/${slug}`,
    },
  };
}

export default async function TestingGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = guides[slug];
  if (!data) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Testing", item: `${SITE_URL}/testing` },
      { "@type": "ListItem", position: 3, name: data.h1, item: `${SITE_URL}/testing/${slug}` },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="bg-navy text-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <nav className="text-sm text-white/60 mb-6">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/testing" className="hover:text-white">Testing</Link>
            <span className="mx-2">/</span>
            <span>{data.h1}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{data.h1}</h1>
          <p className="text-xl text-white/80">{data.tagline}</p>
        </div>
      </section>

      <article className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto space-y-12">
          {data.body.map((section, i) => (
            <section key={i}>
              <h2 className="text-2xl font-bold text-navy mb-4">{section.heading}</h2>
              <p className="text-gray-700 leading-relaxed">{section.content}</p>
            </section>
          ))}
        </div>
      </article>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-8">Key Takeaways</h2>
          <ul className="space-y-3">
            {data.keyTakeaways.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-brand mt-1 font-bold">✓</span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {data.faq.map((f, i) => (
              <div key={i}>
                <h3 className="font-semibold text-navy mb-2">{f.q}</h3>
                <p className="text-gray-700">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-6">Related Resources</h2>
          <div className="flex flex-wrap gap-4">
            {data.relatedLinks.map((r, i) => (
              <Link
                key={i}
                href={r.href}
                className="bg-white border border-gray-200 rounded-lg px-5 py-3 text-brand font-medium hover:border-brand transition-colors"
              >
                {r.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-brand text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Need a TC test strategy that actually holds up?</h2>
        <p className="text-white/80 mb-8 max-w-xl mx-auto">
          Talk to a PLM testing specialist about your environment.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-white text-brand font-semibold px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Get in Touch
        </Link>
      </section>
    </>
  );
}
