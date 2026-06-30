import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

type IntegrationData = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  tagline: string;
  intro: string;
  whatWeIntegrate: string[];
  integrationApproach: string;
  commonIssues: { title: string; body: string }[];
  relatedIntegrations: { label: string; href: string }[];
  faq: { q: string; a: string }[];
};

const integrations: Record<string, IntegrationData> = {
  "jenkins": {
    metaTitle: "Teamcenter Jenkins Integration — CI/CD Pipeline | Tattva PLM",
    metaDescription:
      "Integrate Jenkins with Teamcenter for automated BMIDE deployment and test execution. CI/CD pipeline patterns for PLM configuration delivery using Jenkins.",
    h1: "Teamcenter + Jenkins Integration",
    tagline: "Jenkins-driven CI/CD for Teamcenter configuration and test automation.",
    intro:
      "Jenkins remains a common CI/CD choice for organizations that built their automation stack before Azure DevOps or GitHub Actions became dominant, or that run a mixed-vendor toolchain. Integrating Jenkins with Teamcenter automates BMIDE deployment, triggers Playwright/API test suites, and gates promotion across environments — the same outcomes as an Azure DevOps pipeline, implemented with Jenkins's plugin-based architecture.",
    whatWeIntegrate: [
      "Jenkinsfile pipeline stages for BMIDE template build, deploy, and validation",
      "Triggered Playwright and API test suite execution post-deployment",
      "Git webhook triggers on BMIDE/workflow configuration repository commits",
      "Environment-specific credential injection via Jenkins Credentials plugin",
      "Build artifact promotion across dev/test/staging/production TC environments",
      "Slack/email notification on pipeline failure for on-call visibility",
    ],
    integrationApproach:
      "We implement TC pipelines in Jenkins using a declarative Jenkinsfile stored alongside BMIDE configuration in Git, with stages calling TC's command-line deployment utilities and our custom test automation framework. Jenkins agents are provisioned with the TC client tools and network access required to reach each target TC environment, with credentials scoped per-environment via the Credentials plugin rather than hardcoded in the pipeline.",
    commonIssues: [
      {
        title: "Agent environment drift",
        body: "Jenkins agents that aren't consistently provisioned can have different TC client tool versions, causing deployment scripts to behave inconsistently across runs. We containerize the agent environment to eliminate this drift.",
      },
      {
        title: "Credential sprawl across jobs",
        body: "Without centralized credential management, TC environment credentials get duplicated across multiple Jenkins jobs, making rotation error-prone. The Credentials plugin with scoped, shared credentials resolves this.",
      },
    ],
    relatedIntegrations: [
      { label: "GitHub Actions", href: "/integrations/github-actions" },
      { label: "GitLab CI", href: "/integrations/gitlab-ci" },
      { label: "Azure Boards", href: "/integrations/azure-boards" },
    ],
    faq: [
      {
        q: "Should we migrate from Jenkins to Azure DevOps for Teamcenter CI/CD?",
        a: "Not necessarily. If your broader toolchain is already invested in Jenkins and it's meeting your needs, there's limited benefit in migrating purely for TC pipelines. We build TC automation against whichever CI/CD platform an organization already runs.",
      },
    ],
  },

  "github-actions": {
    metaTitle: "Teamcenter GitHub Actions Integration | Tattva PLM",
    metaDescription:
      "Automate Teamcenter BMIDE deployment and Playwright testing with GitHub Actions. CI/CD workflow patterns for TC configuration delivery on GitHub.",
    h1: "Teamcenter + GitHub Actions Integration",
    tagline: "GitHub-native CI/CD workflows for Teamcenter configuration delivery.",
    intro:
      "For organizations standardizing source control and engineering workflow on GitHub, GitHub Actions provides a natural CI/CD layer for Teamcenter BMIDE deployment and test automation without introducing a separate pipeline platform. Workflows live in the same repository as the BMIDE configuration and test code they operate on, keeping the full delivery chain in one place.",
    whatWeIntegrate: [
      "GitHub Actions workflow YAML for BMIDE template build, deploy, and validation",
      "Playwright test execution as a workflow job with artifact upload for test reports",
      "Environment protection rules requiring manual approval before production deployment",
      "Self-hosted runners with TC client tools for environments without public internet access",
      "Status checks blocking pull request merge until automated tests pass",
    ],
    integrationApproach:
      "We implement TC delivery as GitHub Actions workflows triggered on push to specific branches, using self-hosted runners (required when the target TC environment isn't reachable from GitHub's hosted runner network) configured with the necessary TC client tools and deployment scripts. GitHub Environments with required reviewers implement the approval gate before production deployment.",
    commonIssues: [
      {
        title: "Hosted runners can't reach on-premise TC environments",
        body: "GitHub's hosted runners run in GitHub's cloud and can't reach an on-premise TC server behind a corporate firewall. Self-hosted runners deployed within the corporate network resolve this.",
      },
      {
        title: "Secrets management across multiple environments",
        body: "Each target TC environment needs its own scoped credentials. GitHub Environments with environment-specific secrets, rather than repository-level secrets, keeps credentials properly isolated.",
      },
    ],
    relatedIntegrations: [
      { label: "Jenkins", href: "/integrations/jenkins" },
      { label: "Azure Boards", href: "/integrations/azure-boards" },
      { label: "Jira", href: "/integrations/jira" },
    ],
    faq: [
      {
        q: "Can GitHub Actions deploy to an on-premise Teamcenter environment?",
        a: "Yes, using a self-hosted runner installed within your corporate network with access to the target TC servers. GitHub's hosted runners cannot reach environments behind a firewall, so self-hosted runners are required for most on-premise TC deployments.",
      },
    ],
  },

  "gitlab-ci": {
    metaTitle: "Teamcenter GitLab CI Integration | Tattva PLM",
    metaDescription:
      "Build Teamcenter CI/CD pipelines with GitLab CI. BMIDE deployment automation, Playwright test stages, and environment promotion using .gitlab-ci.yml.",
    h1: "Teamcenter + GitLab CI Integration",
    tagline: "GitLab-native pipelines for Teamcenter configuration delivery.",
    intro:
      "Organizations running GitLab as their source control and DevOps platform extend the same toolchain to Teamcenter delivery through GitLab CI. A single .gitlab-ci.yml defines build, test, and deployment stages for BMIDE configuration, keeping pipeline definition, source code, and merge request review in one integrated platform.",
    whatWeIntegrate: [
      "Multi-stage .gitlab-ci.yml pipelines for BMIDE build, deploy, and test",
      "GitLab Runners configured with TC client tools for each target environment",
      "Merge request pipelines that validate BMIDE changes before merge approval",
      "Manual deployment gates using GitLab's protected environments",
      "Pipeline status badges and merge request integration for visibility",
    ],
    integrationApproach:
      "We structure GitLab CI pipelines with distinct stages (build, deploy-test, test, deploy-staging, deploy-production) using GitLab's `rules` syntax to control which stages run on which branches or merge request events. Protected environments and required approvals gate the production deployment stage, with GitLab Runners — self-hosted within the corporate network — executing the actual TC deployment scripts.",
    commonIssues: [
      {
        title: "Runner tagging misconfiguration",
        body: "GitLab CI jobs route to runners by tag; if tags aren't configured correctly, a job intended for a TC-capable runner can be picked up by a generic runner lacking TC tools. Explicit tag matching per job prevents this.",
      },
      {
        title: "Merge request pipeline scope creep",
        body: "Running the full deployment pipeline on every merge request slows review cycles unnecessarily. We scope MR pipelines to build and test stages only, reserving deployment stages for merges to protected branches.",
      },
    ],
    relatedIntegrations: [
      { label: "Jenkins", href: "/integrations/jenkins" },
      { label: "GitHub Actions", href: "/integrations/github-actions" },
      { label: "SonarQube", href: "/integrations/sonarqube" },
    ],
    faq: [
      {
        q: "Does GitLab CI support the same environment promotion model as Azure DevOps?",
        a: "Yes — GitLab's protected environments and approval rules provide equivalent governance to Azure DevOps's environment protection, though the configuration syntax and UI differ. The underlying pipeline concepts (stages, gates, approvals) translate directly.",
      },
    ],
  },

  "testrail": {
    metaTitle: "Teamcenter TestRail Integration | Tattva PLM",
    metaDescription:
      "Connect TestRail to Teamcenter test automation for centralized test case management, execution tracking, and traceability across PLM test suites.",
    h1: "Teamcenter + TestRail Integration",
    tagline: "Centralized test case management for Teamcenter testing programs.",
    intro:
      "As a TC testing program grows beyond a handful of Playwright scripts into hundreds of test cases across UI, API, and integration layers, TestRail provides the test case management layer — organizing test cases by module, tracking execution history across releases, and giving non-technical stakeholders visibility into test coverage and pass rates without needing to read test code.",
    whatWeIntegrate: [
      "Automated test result publishing from Playwright/CI runs into TestRail via API",
      "Test case organization mirroring TC module structure (Structure Manager, Change Manager, AWC)",
      "Requirements traceability linking TestRail test cases to PLM functional requirements",
      "Release-based test run tracking for go-live and upgrade UAT sign-off",
      "Defect linking between TestRail failures and Jira/Azure Boards tickets",
    ],
    integrationApproach:
      "We integrate TestRail via its REST API, with our CI pipeline automatically creating a test run in TestRail at the start of each pipeline execution and publishing individual test results as the Playwright/API suite completes — giving stakeholders a TestRail dashboard view of automated test results without manual data entry duplicating what the automation already produced.",
    commonIssues: [
      {
        title: "Manual test case duplication",
        body: "Teams sometimes maintain test cases independently in TestRail and in automation code, causing drift. We treat automated test code as the source of truth and sync case descriptions to TestRail, not the reverse.",
      },
      {
        title: "API rate limits on large suites",
        body: "Publishing hundreds of individual test results via API can hit TestRail's rate limits. Batch result submission resolves this for large suites.",
      },
    ],
    relatedIntegrations: [
      { label: "Selenium", href: "/integrations/selenium" },
      { label: "Jira / Xray", href: "/integrations/jira-xray" },
      { label: "Postman", href: "/integrations/postman" },
    ],
    faq: [
      {
        q: "Is TestRail necessary if we already have a Playwright test suite?",
        a: "It depends on your reporting needs. Playwright's own HTML reports are sufficient for engineering teams, but TestRail adds value when non-technical stakeholders (program managers, quality, auditors) need dashboard-level visibility into coverage and pass rates across releases.",
      },
    ],
  },

  "selenium": {
    metaTitle: "Teamcenter Selenium Testing Integration | Tattva PLM",
    metaDescription:
      "Selenium-based test automation for Teamcenter Active Workspace — when to use Selenium vs Playwright, and migration paths between the two frameworks.",
    h1: "Teamcenter + Selenium Integration",
    tagline: "Selenium-based browser automation for legacy AWC test suites.",
    intro:
      "Many organizations have existing Selenium-based test suites for Active Workspace built before Playwright matured into the preferred modern choice. We support both — maintaining and extending existing Selenium suites where rewriting isn't justified, and architecting new automation in Playwright where we're building from scratch — based on where the most value lies for each client's specific situation.",
    whatWeIntegrate: [
      "Selenium WebDriver test suites for AWC functional and regression testing",
      "Selenium Grid configuration for parallel cross-browser execution",
      "CI pipeline integration running Selenium suites alongside or instead of Playwright",
      "Incremental migration tooling for moving high-value Selenium tests to Playwright",
    ],
    integrationApproach:
      "For existing Selenium suites, we focus on stabilizing flaky tests (often caused by insufficient explicit waits against AWC's async rendering) and improving CI integration rather than wholesale rewrites unless the suite has become unmaintainable. Where a rewrite is justified, we migrate incrementally — prioritizing the highest-value test cases first rather than attempting a big-bang conversion.",
    commonIssues: [
      {
        title: "Flaky tests from implicit waits",
        body: "Selenium's implicit wait model handles AWC's asynchronous rendering less gracefully than Playwright's auto-waiting, producing intermittent failures. Explicit wait conditions tied to specific DOM states reduce this significantly.",
      },
      {
        title: "Selenium Grid maintenance overhead",
        body: "Self-managed Selenium Grid infrastructure for cross-browser execution requires ongoing maintenance that cloud-based grid providers or Playwright's built-in multi-browser support can eliminate.",
      },
    ],
    relatedIntegrations: [
      { label: "TestRail", href: "/integrations/testrail" },
      { label: "Postman", href: "/integrations/postman" },
    ],
    faq: [
      {
        q: "Should we migrate our existing Selenium AWC tests to Playwright?",
        a: "Only if the Selenium suite is causing real pain — high flakiness, slow execution, or maintenance burden. A well-maintained Selenium suite doesn't need to be rewritten just because Playwright is newer; we evaluate this case by case.",
      },
    ],
  },

  "sonarqube": {
    metaTitle: "Teamcenter SonarQube Integration | Tattva PLM",
    metaDescription:
      "Static code analysis for Teamcenter ITK/SOA custom code using SonarQube. Code quality gates integrated into the TC CI/CD pipeline.",
    h1: "Teamcenter + SonarQube Integration",
    tagline: "Code quality gates for custom Teamcenter extensions and integration code.",
    intro:
      "Custom TC code — ITK extensions, SOA service extensions, and integration middleware — accumulates technical debt like any codebase if it isn't subject to ongoing code quality review. SonarQube integrated into the CI pipeline provides automated static analysis, catching code smells, security vulnerabilities, and maintainability issues before they're merged, rather than relying solely on manual code review.",
    whatWeIntegrate: [
      "SonarQube scanning of custom ITK (C++) and SOA extension (Java) code in the CI pipeline",
      "Quality gate enforcement blocking merge when code quality thresholds aren't met",
      "Security vulnerability scanning for custom integration middleware code",
      "Technical debt tracking and trend reporting across the custom code codebase",
    ],
    integrationApproach:
      "We add a SonarQube scanning stage to the CI pipeline that runs on every pull request touching custom TC code, with quality gate results posted back to the pull request as a status check — failing the gate (and blocking merge) when critical issues or coverage regressions are detected, configured to match the organization's established code quality standards rather than generic defaults.",
    commonIssues: [
      {
        title: "False positives on generated BMIDE code",
        body: "Auto-generated code from BMIDE customization can trigger SonarQube findings that aren't actionable. We exclude generated code paths from scanning to keep the signal focused on hand-written custom code.",
      },
      {
        title: "Quality gate too strict for legacy code",
        body: "Applying a strict quality gate retroactively to a large existing legacy codebase produces an unmanageable backlog of findings. We typically gate only new/changed code initially, expanding scope gradually.",
      },
    ],
    relatedIntegrations: [
      { label: "Jenkins", href: "/integrations/jenkins" },
      { label: "GitLab CI", href: "/integrations/gitlab-ci" },
    ],
    faq: [
      {
        q: "Does SonarQube work with ITK's C++ codebase?",
        a: "Yes, SonarQube supports C++ analysis through its C/C++ plugin, alongside Java analysis for SOA service extensions — both can be scanned within the same SonarQube project and CI pipeline.",
      },
    ],
  },

  "azure-boards": {
    metaTitle: "Teamcenter Azure Boards Integration | Tattva PLM",
    metaDescription:
      "Link Teamcenter change records and defects to Azure Boards work items. Traceability between PLM change management and DevOps work tracking.",
    h1: "Teamcenter + Azure Boards Integration",
    tagline: "Connecting PLM change management to DevOps work item tracking.",
    intro:
      "Azure Boards tracks the engineering work behind TC configuration changes — a BMIDE change, a new integration, a bug fix — as work items linked to the Git commits and pull requests implementing them. Integrating this with TC's own change management (ECR/ECO) gives full traceability from a business change request through to the specific configuration commit and deployment that delivered it.",
    whatWeIntegrate: [
      "Work item linking between Azure Boards tickets and BMIDE/configuration Git commits",
      "Automated work item status transitions tied to pipeline deployment stages",
      "Cross-reference between TC ECR/ECO numbers and Azure Boards work items for full traceability",
      "Sprint and backlog reporting for TC configuration and DevOps enhancement work",
    ],
    integrationApproach:
      "We configure Azure Boards work item linking through commit message conventions (referencing work item IDs) and pipeline-triggered status updates — a work item automatically transitions to 'Deployed to Test' when the linked commit's pipeline run reaches that stage, removing manual status bookkeeping and keeping the board's state accurate without extra developer effort.",
    commonIssues: [
      {
        title: "Disconnected change tracking systems",
        body: "Without explicit linking, TC ECOs and Azure Boards work items are tracked independently with no traceability between the business change and the technical implementation. Commit message conventions and work item linking close this gap.",
      },
    ],
    relatedIntegrations: [
      { label: "Jira", href: "/integrations/jira" },
      { label: "GitHub Actions", href: "/integrations/github-actions" },
    ],
    faq: [
      {
        q: "Can Azure Boards replace Teamcenter's own Change Manager?",
        a: "No — TC Change Manager governs the engineering change process (ECR/ECO approval, impact analysis, item revision). Azure Boards tracks the DevOps/engineering work to implement system changes. They serve different purposes and should be linked, not merged.",
      },
    ],
  },

  "circleci": {
    metaTitle: "Teamcenter CircleCI Integration | Tattva PLM",
    metaDescription:
      "Automate Teamcenter test execution and BMIDE deployment validation with CircleCI. Cloud-native CI/CD patterns for PLM configuration delivery.",
    h1: "Teamcenter + CircleCI Integration",
    tagline: "Cloud-native CI/CD for Teamcenter test automation and deployment validation.",
    intro:
      "CircleCI is a common choice for organizations with a cloud-first DevOps strategy already using it for other engineering tooling. Extending CircleCI to Teamcenter test automation and deployment validation keeps the TC delivery pipeline consistent with the rest of the engineering organization's CI/CD platform, rather than introducing a TC-specific pipeline tool.",
    whatWeIntegrate: [
      "CircleCI config.yml workflows for Playwright test execution against TC environments",
      "Self-hosted CircleCI runners for jobs requiring network access to on-premise TC servers",
      "Parallel test execution splitting large Playwright suites across multiple CircleCI executors",
      "Approval jobs gating production-targeted deployment workflows",
    ],
    integrationApproach:
      "We implement TC test and deployment workflows in CircleCI using self-hosted runners (resource classes) for any job requiring direct network access to TC environments, with CircleCI's native test splitting feature dividing large Playwright suites across parallel executors to keep pipeline duration manageable as the test suite grows.",
    commonIssues: [
      {
        title: "Hosted executor network limitations",
        body: "CircleCI's standard cloud executors can't reach on-premise TC servers behind a firewall, similar to GitHub-hosted runners. Self-hosted runners resolve this for on-premise environments.",
      },
    ],
    relatedIntegrations: [
      { label: "Jenkins", href: "/integrations/jenkins" },
      { label: "GitHub Actions", href: "/integrations/github-actions" },
    ],
    faq: [
      {
        q: "Is CircleCI a good fit for Teamcenter CI/CD if we're starting from scratch?",
        a: "If you have no existing CI/CD platform investment, we typically recommend Azure DevOps for organizations already on Microsoft/Azure, but CircleCI is a solid choice if your broader engineering org already standardizes on it.",
      },
    ],
  },

  "postman": {
    metaTitle: "Teamcenter Postman API Testing Integration | Tattva PLM",
    metaDescription:
      "Use Postman for Teamcenter SOA and REST API testing — collection design, environment management, and exporting tests to automated CI pipelines.",
    h1: "Teamcenter + Postman Integration",
    tagline: "API exploration and test design for Teamcenter's SOA services.",
    intro:
      "Postman serves as the primary tool for exploring and documenting Teamcenter's SOA and REST APIs during test design — engineers build and validate API requests interactively, then convert validated request patterns into automated test code for CI execution. Postman collections also serve as living API documentation for integration developers working against TC's services.",
    whatWeIntegrate: [
      "Postman collections covering core TC SOA services (create, query, modify operations)",
      "Environment variable management for switching between dev/test/staging/production TC instances",
      "Authentication flow handling for TC session token acquisition and renewal",
      "Collection export and conversion to automated test code for CI pipeline execution",
    ],
    integrationApproach:
      "We build organized Postman collections structured by TC module (Structure Manager, Change Manager, Classification) with environment variables for each target TC instance and pre-request scripts handling session authentication automatically. For CI execution, validated request logic from Postman is ported to TypeScript/Playwright API tests or run directly via Newman (Postman's CLI runner) within the pipeline.",
    commonIssues: [
      {
        title: "Session token expiry mid-collection-run",
        body: "Long-running collection runs can hit session token expiry partway through. Pre-request scripts that check token validity and re-authenticate automatically prevent mid-run failures.",
      },
    ],
    relatedIntegrations: [
      { label: "TestRail", href: "/integrations/testrail" },
      { label: "Jira / Xray", href: "/integrations/jira-xray" },
    ],
    faq: [
      {
        q: "Can Postman collections run automatically in our CI pipeline?",
        a: "Yes, via Newman, Postman's command-line collection runner, which executes a Postman collection headlessly and reports pass/fail results — this is a common bridge between manual Postman exploration and automated CI execution before fully porting tests to code.",
      },
    ],
  },

  "jira-xray": {
    metaTitle: "Teamcenter Jira Xray Test Management Integration | Tattva PLM",
    metaDescription:
      "Integrate Jira Xray with Teamcenter test automation for requirements-to-test traceability, test execution tracking, and release sign-off reporting.",
    h1: "Teamcenter + Jira Xray Integration",
    tagline: "Requirements-to-test traceability for Teamcenter test programs in Jira.",
    intro:
      "Organizations already running Jira for engineering and PLM-adjacent work tracking often extend it to test management via the Xray plugin, rather than adopting a separate test management tool. Xray adds test case, test plan, and test execution objects natively within Jira, linking test results directly to the requirements and defects already tracked there.",
    whatWeIntegrate: [
      "Automated test result import from Playwright/CI runs into Xray test executions via API",
      "Requirements traceability linking Xray test cases to Jira-tracked PLM requirements",
      "Test plan organization aligned to TC release and UAT cycles",
      "Defect auto-creation in Jira from failed automated test runs",
    ],
    integrationApproach:
      "We integrate via Xray's REST API, with the CI pipeline automatically creating a test execution in Xray for each pipeline run and importing individual Playwright/API test results — preserving the traceability link from requirement to test case to execution result that Xray is specifically designed to maintain, without manual re-entry of results already produced by automation.",
    commonIssues: [
      {
        title: "Test case duplication between code and Xray",
        body: "Similar to TestRail, maintaining test case descriptions independently in both Xray and automation code causes drift. We treat automated test specs as the source of truth, syncing descriptions to Xray.",
      },
    ],
    relatedIntegrations: [
      { label: "Jira", href: "/integrations/jira" },
      { label: "TestRail", href: "/integrations/testrail" },
    ],
    faq: [
      {
        q: "Should we use Xray or TestRail for Teamcenter test management?",
        a: "If your organization already uses Jira for work tracking, Xray's native integration avoids introducing a separate tool. If you don't use Jira, or want a dedicated test management platform independent of your issue tracker, TestRail is the better fit.",
      },
    ],
  },

  "altium-designer": {
    metaTitle: "Teamcenter Altium Designer Integration | Tattva PLM",
    metaDescription:
      "Integrate Altium Designer with Teamcenter PLM for ECAD-MCAD co-design. Sync PCB schematics, BOMs, and component libraries between Altium and TC.",
    h1: "Teamcenter + Altium Designer Integration",
    tagline: "ECAD-MCAD collaboration between Altium Designer and Teamcenter.",
    intro:
      "Altium Designer is widely used for PCB schematic capture and layout in electronics product development. Integrating Altium with Teamcenter PLM connects ECAD component data, schematic datasets, and PCB BOMs with the mechanical CAD, product structure, and change management workflows in TC. The result is a single product BOM that spans both mechanical and electronic content — and a change process that captures both ECAD and MCAD changes.",
    whatWeIntegrate: [
      "Altium PCB schematic and layout files managed as TC datasets with revision control",
      "ECAD BOM synchronized to TC product structure as child BOM items",
      "Altium component library linked to TC Classification preferred parts library",
      "New component requests — Altium engineers request new TC item creation from within Altium",
      "Change notification — released TC ECO triggers ECAD design update notification",
      "JT/STEP export — PCB 3D body published to TC for mechanical clearance check in NX",
      "Lifecycle state — Altium design files locked in TC when released to manufacturing",
    ],
    integrationApproach:
      "Altium-TC integration is implemented using the IDX (IPC-2581 Derivative Exchange) format for BOM exchange and the Altium-TC connector for dataset management. The connector enables Altium designers to check in and check out PCB design files directly from within Altium. Component library synchronization uses the TC-Altium component bridge, which pushes preferred parts from TC Classification into the Altium component library.",
    commonIssues: [
      {
        title: "Duplicate component creation",
        body: "Without a governed component request workflow, ECAD engineers create new Altium library components that duplicate existing TC items. The TC-Altium library sync and a new-component approval workflow eliminate this duplication.",
      },
      {
        title: "BOM format mismatch",
        body: "Altium BOM exports list components by reference designator; TC BOM is structured by item number. The IDX exchange format bridges this, but custom mapping may be needed for non-standard Altium BOM configurations.",
      },
    ],
    relatedIntegrations: [
      { label: "Cadence Allegro", href: "/integrations/cadence-allegro" },
      { label: "Zuken", href: "/integrations/zuken" },
      { label: "MATLAB Simulink", href: "/integrations/matlab-simulink" },
    ],
    faq: [
      {
        q: "Does Teamcenter support ECAD-MCAD collaboration with Altium and NX?",
        a: "Yes. TC manages both Altium PCB data and NX mechanical data under the same product structure. The PCB 3D body exported from Altium (as STEP) can be imported into the NX mechanical assembly for enclosure design and clearance verification. Changes to either the ECAD or MCAD model trigger cross-domain review using TC Change Manager.",
      },
      {
        q: "Which Altium Designer versions does the Teamcenter integration support?",
        a: "The Altium-TC connector supports Altium Designer 20 and later. Specific version compatibility depends on the TC release. We verify connector compatibility for your exact TC and Altium version combination before implementation.",
      },
    ],
  },

  "cadence-allegro": {
    metaTitle: "Teamcenter Cadence Allegro Integration | Tattva PLM",
    metaDescription:
      "Integrate Cadence Allegro PCB Designer with Teamcenter. Manage ECAD datasets, PCB BOMs, and component libraries in TC with ECAD-MCAD collaboration.",
    h1: "Teamcenter + Cadence Allegro Integration",
    tagline: "PLM-managed ECAD workflows for Cadence Allegro users.",
    intro:
      "Cadence Allegro is a leading PCB design tool used in semiconductor, consumer electronics, and telecom product development. Integrating Allegro with Teamcenter brings ECAD design files under PLM lifecycle control — with revision history, release workflow, and BOM synchronization into the TC product structure. Electronics companies running Allegro alongside NX for mechanical design benefit from a unified product record spanning both domains.",
    whatWeIntegrate: [
      "Allegro DSN (schematic) and BRD (board) files managed as TC datasets",
      "PCB BOM extracted from Allegro and synchronized to TC product structure",
      "Cadence OrCAD Capture CIS component database linked to TC Classification",
      "New part request — engineers request TC item creation from within Cadence",
      "STEP 3D PCB export published to TC for MCAD clearance and enclosure design",
      "Revision control — Allegro files locked in TC when design is released to fabrication",
      "Change notification — TC ECO release triggers ECAD review task",
    ],
    integrationApproach:
      "Cadence Allegro integration with Teamcenter uses the IPC-2581 or ODB++ BOM exchange format for structured BOM transfer and a TC dataset type for Allegro native files. The OrCAD CIS component database can be synchronized with TC Classification to enforce preferred parts usage. For organizations using Cadence Virtuoso alongside Allegro, the integration scope extends to IC-level schematic data.",
    commonIssues: [
      {
        title: "CIS vs TC component governance",
        body: "Cadence CIS has its own component governance model that may conflict with TC Classification. Establishing a single source of truth — TC Classification as master, CIS as synchronized library — requires a governance decision and data synchronization setup.",
      },
      {
        title: "Board revision vs part revision",
        body: "Cadence Allegro has its own revision scheme inside BRD files. Aligning Allegro internal revision labels with TC item revision identifiers (A, B, C...) requires configuration and discipline from ECAD designers.",
      },
    ],
    relatedIntegrations: [
      { label: "Altium Designer", href: "/integrations/altium-designer" },
      { label: "Zuken", href: "/integrations/zuken" },
      { label: "MATLAB Simulink", href: "/integrations/matlab-simulink" },
    ],
    faq: [
      {
        q: "Can Teamcenter manage Cadence OrCAD and Allegro together?",
        a: "Yes. Both OrCAD Capture (schematic) and Allegro PCB (layout) files are managed as TC datasets linked to the same TC item. The full ECAD design chain — schematic to layout to fabrication output — is captured under TC revision control.",
      },
    ],
  },

  zuken: {
    metaTitle: "Teamcenter Zuken CR-8000 & E3 Integration | Tattva PLM",
    metaDescription:
      "Teamcenter integration with Zuken CR-8000 and E3.series for PCB and wire harness PLM. ECAD BOM sync, dataset management, and lifecycle control.",
    h1: "Teamcenter + Zuken Integration",
    tagline: "PLM lifecycle management for Zuken ECAD designs.",
    intro:
      "Zuken's CR-8000 (PCB design) and E3.series (electrical and wire harness design) are widely used in automotive and industrial electronics development. Integrating Zuken tools with Teamcenter PLM connects electrical and harness design data with the mechanical product structure and change management workflow. For automotive Tier 1 suppliers using Zuken for wire harness alongside NX for body structure, this integration closes the gap between electrical and mechanical design in a unified PLM environment.",
    whatWeIntegrate: [
      "CR-8000 Design Force and Design Gateway files managed as TC datasets",
      "E3.series wire harness design files under TC revision control",
      "Harness BOM — E3 component list synchronized to TC electrical BOM",
      "Connector and wire specifications from TC Classification pushed to Zuken libraries",
      "Change notification — TC ECO release triggers E3 harness review",
      "2D/3D harness drawing export linked to TC item as dataset",
      "Lifecycle gate — Zuken design files locked when released to TC",
    ],
    integrationApproach:
      "Zuken E3.series integration with TC uses TC's open dataset framework for native E3 file management and IPC-2581 or XML for BOM exchange. For wire harness, the KBL (Kabelbaumliste) or VEC format is the preferred exchange format for structured harness data. CR-8000 integration follows the same connector architecture as other ECAD tools — dataset check-in/out from within the Zuken authoring environment.",
    commonIssues: [
      {
        title: "Wire harness BOM complexity",
        body: "Wire harness BOMs contain connector instances, wire cut lengths, and variants not easily represented in a standard flat BOM format. The TC data model for harness must handle these entities differently from mechanical part items.",
      },
      {
        title: "Variant harness configurations",
        body: "Automotive harness programs often have hundreds of configuration-specific harness variants. The variant model in TC must be designed to handle harness option codes without creating separate items for each variant.",
      },
    ],
    relatedIntegrations: [
      { label: "Altium Designer", href: "/integrations/altium-designer" },
      { label: "Cadence Allegro", href: "/integrations/cadence-allegro" },
    ],
    faq: [
      {
        q: "Does Teamcenter support KBL format for wire harness data exchange?",
        a: "Yes. TC can import and export KBL (Kabelbaumliste) format for wire harness data exchange. KBL is the standard format for automotive harness data exchange between OEMs and Tier 1 suppliers. We configure the KBL import/export pipeline and validate the harness data model before production use.",
      },
    ],
  },

  solidworks: {
    metaTitle: "Teamcenter SolidWorks Integration (SPDM) | Tattva PLM",
    metaDescription:
      "Teamcenter SolidWorks PDM integration and full TC-SolidWorks connector setup. Migrate from SolidWorks PDM to Teamcenter or run TC as PLM with SolidWorks as CAD.",
    h1: "Teamcenter + SolidWorks Integration",
    tagline: "SolidWorks CAD managed under Teamcenter PLM lifecycle control.",
    intro:
      "SolidWorks is the dominant CAD tool in small-to-mid-market manufacturing. As organizations outgrow SolidWorks PDM and need enterprise PLM capabilities — multi-site access, complex BOM management, ERP integration, or cross-CAD collaboration — Teamcenter becomes the PLM backbone while SolidWorks continues as the CAD authoring tool. We configure the TC-SolidWorks connector for seamless check-in, BOM sync, and lifecycle management.",
    whatWeIntegrate: [
      "SolidWorks part and assembly files (SLDPRT, SLDASM, SLDDRW) as TC datasets",
      "SolidWorks BOM synchronized to TC product structure on check-in",
      "Revision control — SolidWorks files managed with TC revisions, not internal SW revisions",
      "JT generation — SolidWorks files converted to JT via Dispatcher for TC visualization",
      "PDF drawings — SolidWorks drawings published as PDF to TC on release",
      "SolidWorks PDM migration — existing PDM vault data migrated to Teamcenter",
      "Lifecycle state — SolidWorks files locked in TC when items are released",
    ],
    integrationApproach:
      "The TC-SolidWorks integration uses the Teamcenter Engineering Desktop (TCED) connector installed in SolidWorks. This adds a Teamcenter panel within SolidWorks for check-in, check-out, and search operations. Attribute mapping between SolidWorks custom properties and TC item attributes is configured through mapping files. BOM synchronization occurs on check-in of SolidWorks assemblies.",
    commonIssues: [
      {
        title: "SolidWorks external references",
        body: "SolidWorks assemblies with external references (in-context design) require careful handling during check-in — all referenced files must be available in TC at the time of assembly check-in.",
      },
      {
        title: "SolidWorks PDM data migration",
        body: "Migrating from SolidWorks PDM to Teamcenter involves extracting file metadata and revision history from PDM and recreating TC item revisions with linked datasets. Revision history fidelity depends on PDM data completeness.",
      },
    ],
    relatedIntegrations: [
      { label: "Creo Parametric", href: "/integrations/creo-parametric" },
      { label: "SAP S/4HANA", href: "/integrations/sap-s4hana" },
    ],
    faq: [
      {
        q: "Do SolidWorks users need to learn Teamcenter to use the integration?",
        a: "Minimal learning is required. The TC-SolidWorks connector adds a TC panel inside SolidWorks — designers check in, check out, and search TC items from within their familiar SolidWorks environment. Workflow-heavy operations (change requests, approvals) may require AWC access, but day-to-day CAD management happens inside SolidWorks.",
      },
    ],
  },

  "creo-parametric": {
    metaTitle: "Teamcenter PTC Creo Parametric Integration | Tattva PLM",
    metaDescription:
      "Teamcenter Creo Parametric integration for TC-Creo connector setup, BOM sync, and MCAD lifecycle management. Expert Creo-TC integration for PTC users adopting Siemens PLM.",
    h1: "Teamcenter + Creo Parametric Integration",
    tagline: "PTC Creo CAD data under Teamcenter PLM lifecycle control.",
    intro:
      "Organizations that use PTC Creo as their CAD tool but require enterprise PLM capabilities beyond Windchill often choose Teamcenter as their PLM platform. TC-Creo integration provides check-in, revision control, BOM synchronization, and lifecycle management for Creo part and assembly files — all from within the Creo authoring environment.",
    whatWeIntegrate: [
      "Creo PRT and ASM files managed as TC datasets with revision control",
      "Creo assembly BOM synchronized to TC product structure on check-in",
      "Creo drawing DRW files published as PDF to TC on release",
      "JT generation from Creo files via Dispatcher for TC visualization",
      "Lifecycle gate — Creo files locked when TC item reaches Released state",
      "Attribute mapping — Creo parameters mapped to TC item attributes",
      "Family table management — Creo family table instances handled as separate TC items",
    ],
    integrationApproach:
      "TC-Creo integration uses the Teamcenter Creo Connector installed as a Creo add-in. This adds TC operations (check-in, check-out, search, lifecycle) accessible from the Creo menu. Configuration involves defining the attribute mapping file, BOM structure rules, and dataset type assignment for Creo file types. Family tables — Creo's parametric configuration mechanism — require specific handling in the TC data model.",
    commonIssues: [
      {
        title: "Creo family table handling",
        body: "Creo family tables create multiple instances from a single master part. TC must create separate item revisions for each family table instance, or represent the family table as a classification. The approach depends on whether instances are individually released and tracked.",
      },
      {
        title: "Windchill-to-TC migration",
        body: "Organizations migrating from Windchill+Creo to TC+Creo must extract Windchill product structure, file revisions, and workflow history and recreate them in TC. Creo files themselves migrate without modification — the PLM metadata is the challenge.",
      },
    ],
    relatedIntegrations: [
      { label: "SolidWorks", href: "/integrations/solidworks" },
      { label: "IBM DOORS", href: "/integrations/ibm-doors" },
    ],
    faq: [
      {
        q: "Is the Teamcenter-Creo integration as good as Windchill-Creo?",
        a: "The TC-Creo connector is a mature, production-grade integration that handles the same core workflows as Windchill. The difference is ecosystem: Windchill and Creo share the PTC ecosystem and have deeper out-of-the-box integration in some areas. TC-Creo is the right choice when TC is your enterprise PLM standard and you need to extend its governance to Creo users.",
      },
    ],
  },

  "matlab-simulink": {
    metaTitle: "Teamcenter MATLAB Simulink Integration | Tattva PLM",
    metaDescription:
      "Integrate MATLAB Simulink models with Teamcenter PLM for model-based systems engineering. Version control Simulink models, link to requirements, and manage releases.",
    h1: "Teamcenter + MATLAB Simulink Integration",
    tagline: "Simulink model lifecycle management in Teamcenter PLM.",
    intro:
      "MATLAB and Simulink are used for algorithm development, system simulation, and code generation in embedded software, control systems, and mechatronic product development. Integrating Simulink with Teamcenter PLM brings simulation models under the same revision control, change management, and release governance as mechanical CAD and electrical design — enabling model-based systems engineering (MBSE) practices across the full product lifecycle.",
    whatWeIntegrate: [
      "Simulink MDL and SLX files managed as TC datasets with revision control",
      "MATLAB M-file scripts and toolbox configurations as TC datasets",
      "Simulink model links to TC system requirements (via Polarion or TC RM)",
      "Generated code outputs (Embedded Coder) linked to the Simulink model revision",
      "Model release workflow — Simulink model released via TC change process",
      "Simulation result datasets — simulation output files stored against model revision",
      "Model parameter linking — TC item attributes linked to Simulink model parameters",
    ],
    integrationApproach:
      "Simulink-TC integration is implemented through TC's open dataset framework — Simulink files are defined as TC datasets and managed through the TC rich client or AWC. Model linking to requirements is done through TC RM or Polarion, with trace links from requirement objects to specific Simulink model versions. For automated test and simulation pipelines, TC workflow can trigger Simulink batch runs via Dispatcher custom handlers.",
    commonIssues: [
      {
        title: "Model dependency management",
        body: "Simulink models reference library blocks and subsystem models from external files. All dependencies must be checked in to TC together, or the model cannot be loaded from TC in isolation.",
      },
      {
        title: "Generated code traceability",
        body: "Organizations using Embedded Coder for auto-code generation need to trace the generated code back to the Simulink model revision. TC can store generated code as a dataset linked to the model revision, but the code generation pipeline must be automated.",
      },
    ],
    relatedIntegrations: [
      { label: "IBM DOORS", href: "/integrations/ibm-doors" },
      { label: "Jira", href: "/integrations/jira" },
    ],
    faq: [
      {
        q: "Can Teamcenter store Simulink test harnesses and simulation results?",
        a: "Yes. TC can store any file type as a dataset. Simulink test harnesses, simulation configuration sets, and result data files (MAT files, logs) are all managed as TC datasets linked to the model revision they were run against. This provides a complete audit trail of what was tested with which model version.",
      },
    ],
  },

  "ibm-doors": {
    metaTitle: "Teamcenter IBM DOORS / DOORS Next Integration | Tattva PLM",
    metaDescription:
      "Integrate IBM DOORS and DOORS Next Generation with Teamcenter PLM. Requirements traceability from DOORS to PLM design data, change records, and verification evidence.",
    h1: "Teamcenter + IBM DOORS Integration",
    tagline: "Requirements from DOORS — traceability in Teamcenter.",
    intro:
      "IBM DOORS (legacy) and DOORS Next Generation (NG) are the most widely deployed requirements management tools in aerospace, defence, automotive, and rail industries. Integrating DOORS with Teamcenter PLM creates bi-directional traceability between requirements in DOORS and the design items, change records, and verification evidence in TC — enabling end-to-end requirements lifecycle management without manually duplicating data.",
    whatWeIntegrate: [
      "DOORS requirements imported into TC RM or Polarion with link preservation",
      "Bi-directional traceability — DOORS requirement linked to TC design item or BOM position",
      "Requirement change notification — DOORS requirement change triggers TC impact review",
      "Verification evidence — TC test records linked to DOORS requirement for closure",
      "Compliance matrix — requirements vs. design coverage view spanning both systems",
      "DOORS NG / Teamcenter — OSLC-based link synchronization between systems",
      "Requirement export — TC RM requirements exported to DOORS format for customer delivery",
    ],
    integrationApproach:
      "DOORS Next Generation integrates with Teamcenter via OSLC (Open Services for Lifecycle Collaboration) — a standard that allows bi-directional links between requirements in DOORS NG and items in TC or Polarion. Legacy DOORS integrates via DOORS Extensions (DXL) scripts and TC-DOORS connector or manual export/import. For Polarion-centric deployments, Polarion-DOORS NG OSLC linking is the standard approach.",
    commonIssues: [
      {
        title: "DOORS module structure not mapped",
        body: "DOORS organizes requirements in modules and baselines. When importing into TC or Polarion, the DOORS module hierarchy must be mapped to the TC/Polarion project structure — otherwise requirements become a flat, unnavigable list.",
      },
      {
        title: "Link maintenance after DOORS baseline",
        body: "When DOORS requirements are baselined for a program phase, the links to TC design items must reference the baseline version, not the current version. Link versioning across systems is the most complex aspect of the integration.",
      },
    ],
    relatedIntegrations: [
      { label: "MATLAB Simulink", href: "/integrations/matlab-simulink" },
      { label: "Jira", href: "/integrations/jira" },
    ],
    faq: [
      {
        q: "Does the DOORS-Teamcenter integration work for both legacy DOORS 9.x and DOORS Next?",
        a: "Yes, but via different mechanisms. DOORS 9.x uses a custom connector or DXL-based export/import. DOORS Next Generation uses OSLC, which provides a more robust, standards-based link that works with both TC and Polarion. We implement both approaches — the choice depends on which DOORS version your customer or program requires.",
      },
    ],
  },

  jira: {
    metaTitle: "Teamcenter Jira Integration for PLM & Agile | Tattva PLM",
    metaDescription:
      "Integrate Teamcenter PLM with Jira for cross-team traceability. Link Jira issues to TC change records, requirements, and PLM items for hardware-software alignment.",
    h1: "Teamcenter + Jira Integration",
    tagline: "Connect hardware PLM change management with Agile software tracking.",
    intro:
      "Software development teams use Jira for sprint planning, bug tracking, and feature delivery while hardware engineering runs change management in Teamcenter PLM. Integrating Jira and TC creates traceability between software issues and hardware change records — enabling true system-level impact analysis when either hardware design or software behavior changes.",
    whatWeIntegrate: [
      "Jira issue linked to TC Change Request or Change Order for cross-domain traceability",
      "TC ECO triggers Jira story creation for software impact assessment",
      "Jira defect linked to TC item and revision it applies to",
      "Software release version in Jira linked to TC product baseline",
      "TC workflow notification triggers Jira ticket creation for software team review",
      "Bi-directional status — Jira issue closed updates TC task completion",
      "Traceability report — combined hardware/software traceability matrix",
    ],
    integrationApproach:
      "Jira-TC integration is implemented using Jira's REST API (for Jira Cloud or Server) and TC's BMIDE-defined integration services. Webhooks on the Jira side trigger TC record creation, and TC workflow transitions can call Jira APIs to update issue status. For Polarion-centric deployments, Polarion-Jira integration handles the ALM side while TC-Polarion handles the PLM connection.",
    commonIssues: [
      {
        title: "Workflow state mismatch",
        body: "Jira's Agile workflow (To Do → In Progress → Done) doesn't map cleanly to TC's gate-based change process. Clear rules for what Jira state corresponds to which TC workflow state must be defined before implementation.",
      },
      {
        title: "Ownership ambiguity",
        body: "When a hardware change impacts software and vice versa, it's unclear who owns the integration ticket. Cross-domain ownership rules must be defined as part of the integration design — not left to individual teams.",
      },
    ],
    relatedIntegrations: [
      { label: "IBM DOORS", href: "/integrations/ibm-doors" },
      { label: "SharePoint", href: "/integrations/sharepoint" },
    ],
    faq: [
      {
        q: "Can the Teamcenter-Jira integration work with Jira Cloud?",
        a: "Yes. Jira Cloud exposes the same REST API as Jira Server. The integration uses webhooks and REST calls — the same approach works for both. Authentication differs (Jira Cloud uses OAuth 2.0 or API tokens; Jira Server uses basic auth or OAuth 1.0) and is handled in the connector configuration.",
      },
    ],
  },

  sharepoint: {
    metaTitle: "Teamcenter SharePoint Integration | Tattva PLM",
    metaDescription:
      "Integrate Teamcenter PLM with Microsoft SharePoint for document management alignment. Publish controlled TC documents to SharePoint and link SharePoint content to PLM records.",
    h1: "Teamcenter + SharePoint Integration",
    tagline: "Bridging PLM document control with SharePoint collaboration.",
    intro:
      "Many organizations use SharePoint as their enterprise content management and collaboration platform while Teamcenter manages controlled engineering documents. The tension between these two systems — SharePoint's open collaboration model and TC's controlled release model — requires a clear integration strategy that defines which documents belong in each system and how controlled TC documents are published to SharePoint for broader organizational access.",
    whatWeIntegrate: [
      "Controlled TC document published to SharePoint on release — read-only copy",
      "SharePoint document linked to TC item as an external dataset reference",
      "Program document packages — gate review packages exported from TC to SharePoint",
      "TC search federation — find TC documents from SharePoint search (via connector)",
      "SharePoint lists synchronized with TC item attribute data for reporting",
      "Regulatory submission packages assembled from TC data and published to SharePoint",
      "Automatic obsolescence — when TC revision supersedes, SharePoint copy marked obsolete",
    ],
    integrationApproach:
      "TC-SharePoint integration is typically one-directional: released TC documents are published as read-only copies to SharePoint for consumption by non-TC users (finance, operations, quality). The publish trigger is a TC workflow action on item release. SharePoint document libraries are organized to mirror TC classification or product structure hierarchy.",
    commonIssues: [
      {
        title: "Document version confusion",
        body: "Publishing TC documents to SharePoint creates two copies — the TC-controlled master and the SharePoint copy. Users editing the SharePoint copy instead of updating TC creates version divergence. Strict read-only permissions on the SharePoint copy must be enforced.",
      },
      {
        title: "Integration maintenance after O365 updates",
        body: "SharePoint Online (O365) updates its API regularly. Integration connectors built on older SharePoint APIs may break after Microsoft updates. Using Microsoft Graph API rather than legacy SOAP APIs provides a more stable integration foundation.",
      },
    ],
    relatedIntegrations: [
      { label: "Jira", href: "/integrations/jira" },
      { label: "SAP S/4HANA", href: "/integrations/sap-s4hana" },
    ],
    faq: [
      {
        q: "Should engineering documents be in Teamcenter or SharePoint?",
        a: "Controlled engineering documents — drawings, specifications, test reports, and BOMs subject to release control — belong in Teamcenter. Collaboration documents — meeting notes, draft proposals, and project communications — belong in SharePoint. The integration publishes TC-released documents to SharePoint as read-only artifacts for cross-organizational access.",
      },
    ],
  },

  "infor-ln": {
    metaTitle: "Teamcenter Infor LN Integration | Tattva PLM",
    metaDescription:
      "Teamcenter Infor LN ERP integration for BOM transfer, item master sync, and engineering change propagation. Connect PLM and ERP for discrete manufacturers.",
    h1: "Teamcenter + Infor LN Integration",
    tagline: "PLM-to-ERP integration for Infor LN discrete manufacturers.",
    intro:
      "Infor LN (formerly Baan IV/V and LN) is widely used in aerospace, defence, industrial equipment, and project manufacturing. Integrating Teamcenter with Infor LN connects the engineering BOM and item master in TC with the production BOM, item master, and routing in LN — ensuring that released engineering changes propagate into ERP without manual re-entry and transcription errors.",
    whatWeIntegrate: [
      "TC item master synchronized to Infor LN item master on release",
      "Engineering BOM transferred to Infor LN production BOM on ECO release",
      "Routing data from TC MPP published to LN production routing",
      "Engineering change notification — TC ECO triggers LN engineering change workflow",
      "Part number alignment — TC item IDs and LN item numbers synchronized",
      "Unit of measure synchronization between TC and LN item records",
      "Document links — TC released drawings and specs referenced in LN",
    ],
    integrationApproach:
      "TC-Infor LN integration is implemented using Infor ION (Integration Operating Network) as the middleware and Teamcenter's Business Modeler IDE (BMIDE) integration services on the TC side. ION provides the message broker and mapping framework. For organizations without ION, direct SOAP/REST integration between TC and LN via TC's ITK (Integration Toolkit) is an alternative.",
    commonIssues: [
      {
        title: "BOM structure differences",
        body: "TC EBOM structures often don't match LN production BOM structure directly. Phantom assemblies, manufactured vs. purchased item coding, and unit of measure differences require BOM transformation rules in the integration layer.",
      },
      {
        title: "Item master attribute alignment",
        body: "TC item attributes and LN item master fields use different naming conventions and value lists. Attribute mapping tables must be maintained as both systems evolve.",
      },
    ],
    relatedIntegrations: [
      { label: "SAP S/4HANA", href: "/integrations/sap-s4hana" },
      { label: "Oracle Cloud ERP", href: "/integrations/oracle-cloud-erp" },
    ],
    faq: [
      {
        q: "Does Teamcenter have a native connector for Infor LN?",
        a: "Teamcenter does not have an out-of-the-box certified connector for Infor LN (unlike SAP, which has a Siemens-built TC-SAP integration framework). TC-LN integration is implemented using Infor ION and TC's ITK integration services, or via a custom middleware layer. We have built several TC-LN integration projects and have reusable integration components.",
      },
    ],
  },

  "sap-s4hana": {
    metaTitle: "Teamcenter SAP S/4HANA Integration | Tattva PLM",
    metaDescription:
      "Teamcenter SAP S/4HANA integration for BOM transfer, material master sync, and engineering change propagation. Expert TC-SAP integration services for manufacturers.",
    h1: "Teamcenter + SAP S/4HANA Integration",
    tagline: "The most deployed PLM-ERP integration in manufacturing.",
    intro:
      "Teamcenter and SAP are the most common PLM-ERP combination in discrete manufacturing. The TC-SAP integration transfers engineering BOMs, material masters, routings, and engineering changes from Teamcenter to SAP — eliminating manual re-entry of released engineering data into ERP. Siemens provides an official TC-SAP integration framework (NX Open / TC-SAP) with SAP Business Add-Ins (BAdIs) for the SAP side, making this one of the best-supported PLM-ERP integrations in the market.",
    whatWeIntegrate: [
      "Material master creation in SAP triggered by TC item release",
      "Engineering BOM transferred to SAP as production BOM on ECO release",
      "Routing transfer — TC manufacturing process plan exported to SAP PP routing",
      "SAP classification update from TC Classification data",
      "Engineering change management — TC ECO triggers SAP ECM change record",
      "Plant assignment — TC BOM transferred to specific SAP plants",
      "Unit of measure and material type mapping between TC and SAP",
      "SAP CO-PC cost center linkage for make vs. buy cost rollup",
    ],
    integrationApproach:
      "The TC-SAP integration uses the Siemens-provided TC-SAP Integration framework, which includes TC ITK services on the TC side and SAP BAPI/BAdI configurations on the SAP side. The integration middleware can be Siemens SIEVERT, IBM MQ, MuleSoft, or direct RFC/BAPI calls. The SAP side requires SAP basis configuration to enable the TC-SAP BAdI enhancements.",
    commonIssues: [
      {
        title: "EBOM to MBOM to SAP BOM mapping",
        body: "TC Engineering BOM does not map directly to SAP Production BOM without transformation. The EBOM must pass through TC Manufacturing Process Planner to create the MBOM before transfer to SAP — or an ERP BOM transformation step must be included in the integration.",
      },
      {
        title: "SAP master data pre-requisites",
        body: "TC item release triggering SAP material master creation requires SAP master data pre-conditions (profit center, material type, MRP profile) to be defined. Missing master data causes integration failures that must be debugged in both systems.",
      },
    ],
    relatedIntegrations: [
      { label: "Oracle Cloud ERP", href: "/integrations/oracle-cloud-erp" },
      { label: "Infor LN", href: "/integrations/infor-ln" },
      { label: "Delmia Opcenter", href: "/integrations/delmia-opcenter" },
    ],
    faq: [
      {
        q: "How long does a Teamcenter SAP integration project take?",
        a: "A TC-SAP integration covering material master, BOM transfer, and routing typically takes 4 to 6 months for a single plant. Multi-plant rollouts or complex BOM transformation requirements add time. The SAP side (BAdI configuration and testing) is often the critical path, as it requires SAP basis and ABAP resources.",
      },
      {
        q: "Does the integration work with SAP S/4HANA Cloud?",
        a: "The TC-SAP integration is validated for SAP S/4HANA on-premise. SAP S/4HANA Cloud (public edition) has restricted BAPI/RFC access, which limits the integration options. SAP S/4HANA Private Cloud (RISE with SAP) maintains the on-premise extension model and is compatible with the standard TC-SAP integration framework.",
      },
    ],
  },

  "oracle-cloud-erp": {
    metaTitle: "Teamcenter Oracle Cloud ERP Integration | Tattva PLM",
    metaDescription:
      "Teamcenter integration with Oracle Cloud ERP (Fusion) for BOM transfer and item master sync. PLM-ERP integration for Oracle Fusion manufacturers.",
    h1: "Teamcenter + Oracle Cloud ERP Integration",
    tagline: "PLM-to-ERP data flow for Oracle Fusion manufacturers.",
    intro:
      "Oracle Cloud ERP (Fusion Applications) — including Oracle Manufacturing Cloud, Product Hub, and SCM Cloud — is increasingly adopted by mid-to-large manufacturers migrating from Oracle EBS or JD Edwards. Integrating Teamcenter with Oracle Cloud ERP connects the PLM item master and BOM with Oracle's Item Definition and Bill of Materials modules, ensuring released engineering data flows into ERP without manual re-entry.",
    whatWeIntegrate: [
      "TC item master synchronized to Oracle Product Hub on item release",
      "Engineering BOM transferred to Oracle Manufacturing BOM on ECO release",
      "Item categories and item class mapping between TC Classification and Oracle",
      "UOM synchronization between TC and Oracle item master",
      "Engineering change management — TC ECO status propagated to Oracle ECO record",
      "Product structure organization assignment in Oracle from TC site data",
      "Document management — TC released drawings referenced in Oracle item definitions",
    ],
    integrationApproach:
      "TC-Oracle Cloud ERP integration uses Oracle's REST APIs (Oracle Integration Cloud or OIC) on the Oracle side and TC's ITK integration services on the TC side. Oracle Integration Cloud provides the middleware with pre-built Oracle connectors. TC publishes events to OIC via REST or JMS, and OIC maps these to Oracle Cloud ERP API calls.",
    commonIssues: [
      {
        title: "Oracle item master complexity",
        body: "Oracle's item master structure (item organizations, item categories, template-based attributes) is more complex than SAP's material master. Mapping TC item types and attributes to the correct Oracle item templates requires detailed Oracle configuration knowledge.",
      },
    ],
    relatedIntegrations: [
      { label: "SAP S/4HANA", href: "/integrations/sap-s4hana" },
      { label: "Infor LN", href: "/integrations/infor-ln" },
    ],
    faq: [
      {
        q: "Is there a certified Teamcenter connector for Oracle Cloud ERP?",
        a: "Unlike SAP, Siemens does not provide an out-of-the-box certified TC-Oracle Cloud ERP connector. Integration is built using TC's ITK APIs and Oracle's REST APIs via an integration middleware (Oracle Integration Cloud, MuleSoft, or Azure Logic Apps). We have built TC-Oracle Cloud integrations and have reusable integration patterns.",
      },
    ],
  },

  "ifs-applications": {
    metaTitle: "Teamcenter IFS Applications Integration | Tattva PLM",
    metaDescription:
      "Teamcenter IFS Applications ERP integration for BOM, item master, and engineering change synchronization. PLM-ERP for aerospace and defence IFS users.",
    h1: "Teamcenter + IFS Applications Integration",
    tagline: "PLM-ERP integration for IFS Applications manufacturers.",
    intro:
      "IFS Applications is widely used in aerospace, defence, field service, and project manufacturing. For organizations running Teamcenter PLM alongside IFS, integrating the two systems ensures that released engineering BOMs, item masters, and change records flow from TC into IFS — eliminating duplicate data entry and keeping engineering and operations aligned.",
    whatWeIntegrate: [
      "TC item master synchronized to IFS Part record on release",
      "Engineering BOM transferred to IFS Product Structure on ECO release",
      "IFS Manufacturing Routing created from TC MPP process plan data",
      "Engineering change — TC ECO triggers IFS Engineering Change Order",
      "Serial number tracking — TC configuration data linked to IFS asset and serial records",
      "Service BOM — TC service BOM published to IFS Service Management module",
      "Document links — TC released drawings referenced in IFS Part records",
    ],
    integrationApproach:
      "TC-IFS integration uses IFS Connect (IFS's integration framework) on the IFS side and TC ITK/REST services on the TC side. IFS Connect supports both event-driven and scheduled synchronization modes. For aerospace programs, the integration may also cover IFS MRO (Maintenance, Repair, and Overhaul) with TC Service Lifecycle Management data.",
    commonIssues: [
      {
        title: "IFS project BOM vs standard BOM",
        body: "IFS distinguishes between project-specific BOMs and standard product BOMs. TC EBOM structures must be mapped correctly to the appropriate IFS BOM type depending on whether the product is project-manufactured or standard catalog.",
      },
    ],
    relatedIntegrations: [
      { label: "SAP S/4HANA", href: "/integrations/sap-s4hana" },
      { label: "Infor LN", href: "/integrations/infor-ln" },
    ],
    faq: [
      {
        q: "Does the Teamcenter IFS integration support aerospace MRO workflows?",
        a: "Yes. For aerospace and defence customers using IFS MRO, the integration can extend to TC Service Lifecycle Management data — as-maintained configuration, service BOMs, and retrofit records — synchronized to IFS MRO asset and maintenance records. This requires IFS MRO module configuration in addition to the standard BOM/item integration.",
      },
    ],
  },

  "delmia-opcenter": {
    metaTitle: "Teamcenter Delmia Opcenter MES Integration | Tattva PLM",
    metaDescription:
      "Teamcenter integration with Dassault Delmia Opcenter MES for manufacturing BOM and routing transfer. Connect PLM process plans to MES execution.",
    h1: "Teamcenter + Delmia Opcenter Integration",
    tagline: "PLM-to-MES: manufacturing process plans into Opcenter execution.",
    intro:
      "Delmia Opcenter (formerly Dassault Systèmes DELMIA Ortems and Apriso) is an MES platform used for shop floor execution in automotive, aerospace, and high-tech manufacturing. Integrating Teamcenter with Opcenter bridges PLM process plan authoring with MES runtime execution — approved TC manufacturing BOMs and routings become Opcenter work orders without manual re-entry.",
    whatWeIntegrate: [
      "TC Manufacturing BOM published to Opcenter product structure on release",
      "TC MPP process plan transferred to Opcenter routing as operation sequence",
      "Work instructions from TC linked to Opcenter operation steps",
      "Engineering change — TC ECO triggers Opcenter routing revision for review",
      "Serial number — Opcenter production orders linked to TC as-built BOM",
      "Quality plan — TC quality steps from PFMEA linked to Opcenter operations",
      "Resource definition — TC resource master synchronized to Opcenter resource catalog",
    ],
    integrationApproach:
      "TC-Opcenter integration uses Opcenter's REST API or the Opcenter-Teamcenter connector (where available for specific Opcenter versions). TC publishes manufacturing BOM and process plan data on ECO release via integration services. The integration middleware (MuleSoft, Azure Integration, or custom) handles the format transformation between TC MPP data structures and Opcenter product and routing definitions.",
    commonIssues: [
      {
        title: "Operation granularity mismatch",
        body: "TC MPP operations are designed at an engineering level; Opcenter operations are at the shop-floor execution level. The mapping between TC process plan operations and Opcenter operation steps is rarely 1:1 and requires business process alignment.",
      },
    ],
    relatedIntegrations: [
      { label: "SAP S/4HANA", href: "/integrations/sap-s4hana" },
      { label: "Aveva MES", href: "/integrations/aveva-mes" },
    ],
    faq: [
      {
        q: "Can Teamcenter MPP replace Opcenter for process planning?",
        a: "TC MPP and Opcenter serve different purposes. MPP is a PLM-side tool for engineering process plan authoring — defining what operations are needed and in what sequence. Opcenter is an MES for real-time shop floor execution — scheduling, dispatch, tracking, and data collection. They are complementary, not alternatives.",
      },
    ],
  },

  "aveva-mes": {
    metaTitle: "Teamcenter AVEVA MES Integration | Tattva PLM",
    metaDescription:
      "Teamcenter integration with AVEVA MES (formerly Wonderware) for PLM-to-MES manufacturing BOM and process data transfer. Industrial manufacturing connectivity.",
    h1: "Teamcenter + AVEVA MES Integration",
    tagline: "From PLM engineering to AVEVA MES shop floor.",
    intro:
      "AVEVA MES (formerly Wonderware MES and Schneider Electric AMPLA) is widely used in process and discrete manufacturing across oil and gas, power, food and beverage, and industrial equipment sectors. Integrating Teamcenter with AVEVA MES connects engineering product definitions in TC with manufacturing execution in AVEVA — ensuring that released product and process data is available on the shop floor without duplicate data maintenance.",
    whatWeIntegrate: [
      "TC item master and released BOM published to AVEVA product definition",
      "TC MPP process plan transferred to AVEVA operation definitions",
      "Material specification and quality limits from TC published to AVEVA",
      "Engineering change — TC ECO triggers AVEVA product revision workflow",
      "Actual production data from AVEVA linked to TC as-built records",
      "Equipment data from AVEVA linked to TC resource definitions",
      "Quality results from AVEVA MES linked to TC quality records",
    ],
    integrationApproach:
      "TC-AVEVA integration uses AVEVA's OMI (Operations Management Interface) or REST APIs on the AVEVA side and TC ITK services on the TC side. The integration middleware handles format transformation and event routing. For process industries with batch manufacturing, the integration must handle batch record linkage between TC product revisions and AVEVA batch records.",
    commonIssues: [
      {
        title: "Process vs discrete BOM model",
        body: "AVEVA MES serves both process (recipe-based) and discrete (routing-based) manufacturing. TC Engineering BOM is discrete by nature. Organizations using TC for discrete design but AVEVA for process batch execution need a BOM transformation to recipe format.",
      },
    ],
    relatedIntegrations: [
      { label: "Delmia Opcenter", href: "/integrations/delmia-opcenter" },
      { label: "SAP S/4HANA", href: "/integrations/sap-s4hana" },
    ],
    faq: [
      {
        q: "Does AVEVA MES have a native connector for Teamcenter?",
        a: "AVEVA does not provide a certified out-of-the-box Teamcenter connector. Integration is built using AVEVA's OMI APIs and TC's ITK or REST integration services, with a middleware layer handling event routing and format transformation. We have built TC-AVEVA integrations for industrial manufacturers and can share integration architecture patterns.",
      },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(integrations).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = integrations[slug];
  if (!data) return {};
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: `${SITE_URL}/integrations/${slug}` },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: `${SITE_URL}/integrations/${slug}`,
    },
  };
}

export default async function IntegrationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = integrations[slug];
  if (!data) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Integrations", item: `${SITE_URL}/integrations` },
      { "@type": "ListItem", position: 3, name: data.h1, item: `${SITE_URL}/integrations/${slug}` },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="bg-navy text-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <nav className="text-sm text-white/60 mb-6">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/integrations" className="hover:text-white">Integrations</Link>
            <span className="mx-2">/</span>
            <span>{data.h1}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{data.h1}</h1>
          <p className="text-xl text-white/80">{data.tagline}</p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-700 leading-relaxed">{data.intro}</p>
        </div>
      </section>

      {/* What We Integrate */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-8">What We Connect</h2>
          <ul className="space-y-3">
            {data.whatWeIntegrate.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-brand mt-1 font-bold">→</span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Integration Approach */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-6">Integration Approach</h2>
          <p className="text-gray-700 leading-relaxed">{data.integrationApproach}</p>
        </div>
      </section>

      {/* Common Issues */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-8">Common Integration Challenges</h2>
          <div className="space-y-6">
            {data.commonIssues.map((issue, i) => (
              <div key={i} className="bg-white rounded-lg p-6 border border-gray-100">
                <h3 className="font-semibold text-navy mb-2">{issue.title}</h3>
                <p className="text-gray-600">{issue.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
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

      {/* Related Integrations */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-6">Related Integrations</h2>
          <div className="flex flex-wrap gap-4">
            {data.relatedIntegrations.map((r, i) => (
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

      {/* CTA */}
      <section className="py-20 px-6 bg-brand text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to build this integration?</h2>
        <p className="text-white/80 mb-8 max-w-xl mx-auto">
          Talk to a Teamcenter integration specialist about connecting your tools.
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
