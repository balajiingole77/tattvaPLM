import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

type DevOpsGuideData = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  tagline: string;
  body: { heading: string; content: string }[];
  keyTakeaways: string[];
  relatedLinks: { label: string; href: string }[];
  faq: { q: string; a: string }[];
};

const guides: Record<string, DevOpsGuideData> = {
  "azure-devops-yaml-pipeline-teamcenter": {
    metaTitle: "Azure DevOps YAML Pipeline for Teamcenter | Tattva PLM",
    metaDescription:
      "Designing an Azure DevOps YAML pipeline for Teamcenter — BMIDE deploy stages, Playwright test gates, and environment promotion for PLM configuration delivery.",
    h1: "Azure DevOps YAML Pipeline for Teamcenter",
    tagline: "Treating TC configuration delivery like software, not a manual process.",
    body: [
      {
        heading: "Why YAML pipelines over classic pipelines for TC",
        content:
          "Classic (UI-configured) Azure DevOps pipelines store pipeline definitions outside version control, making changes to the deployment process itself untracked and unreviewable. YAML pipelines live in the same Git repository as the BMIDE configuration they deploy, meaning a pipeline change goes through the same pull request review as a code change — critical for TC environments where deployment process errors are as risky as configuration errors.",
      },
      {
        heading: "Pipeline stage structure",
        content:
          "A typical TC YAML pipeline has stages for: build/package (exporting BMIDE template as a deployable artifact), deploy-to-test (applying the BMIDE template to a test TC environment), automated test gate (smoke + functional tests against the test environment), deploy-to-staging (a production-equivalent environment for final validation), and deploy-to-production (manual approval gate before applying to production).",
      },
      {
        heading: "BMIDE deployment automation",
        content:
          "BMIDE template export/import can be scripted via TC's command-line deployment utilities, allowing the pipeline to apply data model changes without a human manually clicking through the BMIDE import wizard — this scripting work is the highest-leverage automation investment for most TC DevOps initiatives, since manual BMIDE deployment is slow and error-prone.",
      },
      {
        heading: "Approval gates and environment protection",
        content:
          "Azure DevOps environment protection rules require manual approval before a deployment proceeds to production — configured per-environment in the YAML pipeline, with specific approvers (TC architect, change board representative) required to sign off, creating an auditable approval record tied directly to the deployment, rather than a separate change management system that can drift out of sync with what was actually deployed.",
      },
    ],
    keyTakeaways: [
      "YAML pipelines version-control the deployment process itself, not just the configuration being deployed",
      "Structure stages: build, deploy-test, automated test gate, deploy-staging, deploy-production with approval",
      "Script BMIDE export/import via TC's CLI utilities rather than manual UI-driven deployment",
      "Use Azure DevOps environment protection rules for auditable, in-pipeline approval gates",
    ],
    relatedLinks: [
      { label: "Azure DevOps for TC", href: "/solutions/azure-devops" },
      { label: "YAML Pipeline Config", href: "/solutions/yaml-pipeline" },
      { label: "BMIDE Customization", href: "/solutions/bmide-customization" },
    ],
    faq: [
      {
        q: "Can BMIDE deployment really be fully automated?",
        a: "Most of it — template export, import, and validation steps script reliably via TC's command-line utilities. Some BMIDE changes (major data model restructuring) still benefit from a manual review checkpoint in the pipeline even when the mechanical deployment steps are automated.",
      },
    ],
  },

  "bmide-ci-cd-pipeline": {
    metaTitle: "BMIDE CI/CD Pipeline Design for Teamcenter | Tattva PLM",
    metaDescription:
      "Building a CI/CD pipeline specifically for BMIDE configuration changes — versioning the data model, automated validation, and safe promotion across environments.",
    h1: "BMIDE CI/CD Pipeline Design",
    tagline: "Bringing continuous integration discipline to TC data model changes.",
    body: [
      {
        heading: "BMIDE as a versioned artifact",
        content:
          "The foundational shift is treating the BMIDE template export as a versioned artifact in Git, just like application code — every data model change becomes a commit with a diff that can be reviewed, rather than a change made directly in a shared BMIDE environment that's hard to track or roll back.",
      },
      {
        heading: "Continuous validation on every BMIDE commit",
        content:
          "On every BMIDE template commit, the pipeline runs automated validation: deploying the change to a disposable or shared test TC instance and running the functional test suite against it. This catches data model regressions within minutes of the change being made, rather than days later when someone notices a broken workflow.",
      },
      {
        heading: "Branching strategy for BMIDE",
        content:
          "We recommend a trunk-based approach with short-lived feature branches for BMIDE changes — long-lived parallel BMIDE branches are difficult to merge because BMIDE's XML-based template format doesn't diff and merge as cleanly as typical source code, so minimizing branch lifetime reduces merge pain significantly.",
      },
      {
        heading: "Promotion across environments",
        content:
          "Once validated in test, the same versioned BMIDE artifact promotes to staging and then production — never re-exported fresh from a different environment at each stage. This 'build once, promote everywhere' principle ensures what was tested is exactly what reaches production, eliminating an entire class of 'worked in test, broke in production' issues caused by configuration drift between separately exported templates.",
      },
    ],
    keyTakeaways: [
      "Treat BMIDE template export as a versioned Git artifact, not a change made directly in a shared environment",
      "Run automated validation against a test TC instance on every BMIDE commit",
      "Use short-lived feature branches — BMIDE's XML format merges poorly across long-lived parallel branches",
      "Build once, promote the same artifact through test/staging/production — never re-export per stage",
    ],
    relatedLinks: [
      { label: "Git Version Control for TC Config", href: "/devops/git-version-control-teamcenter-config" },
      { label: "Branching Strategy for BMIDE", href: "/devops/branching-strategy-bmide" },
      { label: "BMIDE Customization", href: "/solutions/bmide-customization" },
    ],
    faq: [
      {
        q: "How do you handle BMIDE merge conflicts between developers?",
        a: "Short-lived branches and frequent integration minimize conflicts, but when they occur, we resolve them by re-applying the intended logical change to the latest template version rather than attempting a literal XML merge, which is unreliable for BMIDE's template format.",
      },
    ],
  },

  "git-version-control-teamcenter-config": {
    metaTitle: "Git Version Control for Teamcenter Configuration | Tattva PLM",
    metaDescription:
      "Using Git to version-control Teamcenter BMIDE templates, workflow definitions, and AWC configuration. Repository structure and what belongs in source control.",
    h1: "Git Version Control for Teamcenter Configuration",
    tagline: "What belongs in Git when your 'application' is a configured TC environment.",
    body: [
      {
        heading: "What TC artifacts belong in Git",
        content:
          "Beyond custom code (ITK extensions, SOA service extensions), the TC artifacts most organizations fail to version-control are exactly the ones that change most often and cause the most production incidents when mismanaged: BMIDE template exports, workflow process template XML, AWC declarative UI configuration JSON, and any custom report or query definitions.",
      },
      {
        heading: "Repository structure",
        content:
          "We typically structure a single repository with clear top-level folders per artifact type (bmide/, workflows/, awc-config/, integrations/) rather than separate repositories per artifact type — this keeps related changes (a BMIDE attribute addition plus the AWC panel update that surfaces it) in a single reviewable commit rather than split across repos with no atomic linkage.",
      },
      {
        heading: "Commit discipline and history value",
        content:
          "The value of version control isn't just backup — it's the ability to answer 'what changed and why' months later when investigating an issue. Commit messages should reference the change request or ticket driving the configuration change, and commits should be scoped to one logical change rather than batched unrelated changes together.",
      },
      {
        heading: "Bridging the gap from manual configuration",
        content:
          "For organizations with years of TC configuration made directly in production with no version history, we run a baseline capture — exporting the current state of every configurable artifact into Git as a starting commit — before instituting the discipline of version-controlling all future changes from that point forward.",
      },
    ],
    keyTakeaways: [
      "Version-control BMIDE templates, workflow XML, AWC config JSON, and custom reports — not just custom code",
      "Use a single repo with type-based folders so related cross-artifact changes stay in one reviewable commit",
      "Reference the driving change request in every commit message — this is what makes history useful later",
      "Run a baseline capture of current production configuration before instituting version control going forward",
    ],
    relatedLinks: [
      { label: "BMIDE CI/CD Pipeline", href: "/devops/bmide-ci-cd-pipeline" },
      { label: "Branching Strategy for BMIDE", href: "/devops/branching-strategy-bmide" },
      { label: "DevOps Consultation", href: "/solutions/devops-consultation" },
    ],
    faq: [
      {
        q: "Should AWC declarative UI configuration be version-controlled separately from BMIDE?",
        a: "We recommend keeping them in the same repository but separate folders, since AWC config changes are often driven by BMIDE attribute changes — keeping both in one repo lets a single commit capture the complete, related change.",
      },
    ],
  },

  "environment-promotion-teamcenter": {
    metaTitle: "Environment Promotion Strategy for Teamcenter | Tattva PLM",
    metaDescription:
      "Designing dev/test/staging/production environment promotion for Teamcenter — what moves between environments, parity requirements, and promotion gates.",
    h1: "Environment Promotion for Teamcenter",
    tagline: "Getting changes from a developer's workstation to production safely and predictably.",
    body: [
      {
        heading: "The standard environment tier model",
        content:
          "Most TC DevOps setups use four tiers: development (individual or shared, used for active configuration work), test (automated test suite execution), staging (production-equivalent for final validation and performance testing), and production. Each tier serves a distinct purpose — collapsing tiers (skipping staging, for example) removes a validation step that exists specifically to catch issues a smaller test environment wouldn't surface.",
      },
      {
        heading: "Environment parity",
        content:
          "Staging must match production in TC version, BMIDE configuration, data volume characteristics, and integration topology — a staging environment that's a scaled-down toy doesn't actually validate what production behavior will be. This parity requirement is often the most expensive part of a proper promotion pipeline, and the corner most commonly cut under budget pressure.",
      },
      {
        heading: "What promotes vs. what's environment-specific",
        content:
          "BMIDE configuration, workflow templates, and AWC config promote identically across all environments. Integration endpoint URLs, credentials, and environment-specific settings (server names, connection strings) must not be hardcoded into promoted artifacts — they're injected via environment-specific configuration at deploy time, keeping the same build artifact valid across all tiers.",
      },
      {
        heading: "Promotion gates between tiers",
        content:
          "Each promotion (dev→test, test→staging, staging→production) should have an explicit gate: automated test pass for dev→test, full regression pass for test→staging, and a combination of performance validation plus manual change-board approval for staging→production. Defining these gates explicitly — rather than promoting based on informal judgment — is what makes the pipeline trustworthy.",
      },
    ],
    keyTakeaways: [
      "Use four environment tiers — dev, test, staging, production — each serving a distinct validation purpose",
      "Staging must match production in version, configuration, and integration topology, not just be a smaller copy",
      "Never hardcode environment-specific settings into promoted artifacts — inject them at deploy time",
      "Define explicit, automated gates for every promotion step rather than relying on informal judgment",
    ],
    relatedLinks: [
      { label: "Test Lab Setup", href: "/solutions/test-lab" },
      { label: "Azure DevOps YAML Pipeline", href: "/devops/azure-devops-yaml-pipeline-teamcenter" },
      { label: "Automated Rollback", href: "/devops/automated-rollback-teamcenter" },
    ],
    faq: [
      {
        q: "Do we need a separate staging environment if we already have test and production?",
        a: "Yes, if production-scale validation matters to you. Test environments are typically sized for functional validation, not performance or integration topology validation — staging exists specifically to catch the issues that only appear at production-equivalent scale and configuration.",
      },
    ],
  },

  "automated-deployment-bmide": {
    metaTitle: "Automated BMIDE Deployment Scripts | Tattva PLM",
    metaDescription:
      "Scripting automated BMIDE template deployment for Teamcenter — command-line export/import, validation checks, and reducing manual deployment error.",
    h1: "Automated BMIDE Deployment",
    tagline: "Replacing manual BMIDE import clicks with scripted, repeatable deployment.",
    body: [
      {
        heading: "The cost of manual BMIDE deployment",
        content:
          "Manual BMIDE deployment — a person opening the BMIDE import wizard, selecting the template, and clicking through prompts — is slow, requires a TC administrator's direct attention for every deployment, and is exactly the kind of repetitive manual process where human error (wrong template version, skipped validation step, wrong target environment) accumulates over time as deployment frequency increases.",
      },
      {
        heading: "Scripting the deployment",
        content:
          "TC provides command-line utilities for BMIDE template export and import that can be wrapped in deployment scripts — accepting the target environment, template version, and any environment-specific parameters as inputs, then executing the deployment unattended as part of a pipeline run rather than requiring manual intervention.",
      },
      {
        heading: "Pre- and post-deployment validation",
        content:
          "Effective automated deployment scripts include validation steps before deployment (confirming the target environment is in an expected state, no conflicting changes pending) and after (confirming the deployment applied successfully and key data model elements are present as expected) — automating the deployment action alone without automating validation just moves the manual checking step rather than eliminating the risk.",
      },
      {
        heading: "Idempotency and safe re-runs",
        content:
          "Deployment scripts should be safe to re-run if a deployment fails partway through — designed so re-running doesn't corrupt state or duplicate changes. This idempotency property is what makes automated deployment trustworthy enough to run unattended in a pipeline rather than requiring someone to manually verify and clean up after every failure.",
      },
    ],
    keyTakeaways: [
      "Manual BMIDE deployment accumulates human error risk as deployment frequency increases",
      "Wrap TC's command-line export/import utilities in scripts that accept environment and version as parameters",
      "Automate validation before and after deployment, not just the deployment action itself",
      "Design scripts to be idempotent and safe to re-run after a partial failure",
    ],
    relatedLinks: [
      { label: "Azure DevOps YAML Pipeline", href: "/devops/azure-devops-yaml-pipeline-teamcenter" },
      { label: "Platform Utilities", href: "/solutions/platform-utilities" },
      { label: "BMIDE Customization", href: "/solutions/bmide-customization" },
    ],
    faq: [
      {
        q: "Can every type of BMIDE change be deployed via script?",
        a: "Most structural changes (item types, attributes, relations) script reliably. A small number of deeply structural changes (major lifecycle model restructuring) still warrant manual review before applying, even when the mechanical deployment is scripted.",
      },
    ],
  },

  "infrastructure-as-code-teamcenter": {
    metaTitle: "Infrastructure as Code for Teamcenter | Tattva PLM",
    metaDescription:
      "Applying infrastructure-as-code practices to Teamcenter server provisioning — Terraform/ARM templates for TC application, database, and FSC tiers.",
    h1: "Infrastructure as Code for Teamcenter",
    tagline: "Provisioning TC server infrastructure from version-controlled definitions, not manual setup.",
    body: [
      {
        heading: "Why IaC matters for TC infrastructure",
        content:
          "TC environments require multiple coordinated server tiers — application server, database, file server/FSC, Dispatcher. Manually provisioned infrastructure drifts over time as ad-hoc changes accumulate, and stands up a new environment (for a new test instance, or disaster recovery) slowly and inconsistently. Infrastructure as code captures the exact server configuration as version-controlled templates that provision identically every time.",
      },
      {
        heading: "Terraform/ARM for the server tiers",
        content:
          "We define TC's application server, database server, and FSC nodes as Terraform modules (for AWS/multi-cloud) or ARM/Bicep templates (for Azure), parameterized for environment size — the same template provisions a small test instance or a large production cluster by varying instance size and count parameters, rather than maintaining separate manual runbooks per environment tier.",
      },
      {
        heading: "Configuration management layer",
        content:
          "IaC provisions the servers; a configuration management layer (Ansible, or scripted post-provisioning steps in the pipeline) installs and configures the TC application software itself on top of the provisioned infrastructure — these are complementary, not competing, layers of the same automation stack.",
      },
      {
        heading: "Disaster recovery and environment cloning",
        content:
          "The highest practical payoff of TC infrastructure as code is disaster recovery and rapid environment cloning — spinning up a new, fully configured TC test environment in hours rather than the days or weeks a manual provisioning process typically requires, directly supporting the test lab and environment promotion practices that depend on having environments available on demand.",
      },
    ],
    keyTakeaways: [
      "Manually provisioned TC infrastructure drifts over time and is slow to replicate for new environments",
      "Define server tiers as parameterized Terraform/ARM templates that scale by varying parameters, not separate runbooks",
      "Pair infrastructure provisioning (IaC) with a configuration management layer for TC application setup",
      "The biggest practical payoff is fast disaster recovery and on-demand environment cloning",
    ],
    relatedLinks: [
      { label: "On-Premise Deployment", href: "/topics/teamcenter-on-premise-deployment" },
      { label: "Cloud Deployment", href: "/topics/teamcenter-cloud-deployment" },
      { label: "Test Lab Setup", href: "/solutions/test-lab" },
    ],
    faq: [
      {
        q: "Does infrastructure as code work for on-premise TC deployments, or only cloud?",
        a: "It works for both, though the tooling differs — cloud deployments use Terraform/ARM against cloud APIs, while on-premise deployments typically use a combination of virtualization platform automation (vSphere APIs) and configuration management tools for the OS and TC application layer.",
      },
    ],
  },

  "devops-maturity-model-teamcenter": {
    metaTitle: "DevOps Maturity Model for Teamcenter | Tattva PLM",
    metaDescription:
      "A practical DevOps maturity model for Teamcenter organizations — from manual configuration to fully automated CI/CD. Where you are and what's next.",
    h1: "DevOps Maturity Model for Teamcenter",
    tagline: "A practical framework for assessing and advancing your TC DevOps capability.",
    body: [
      {
        heading: "Level 1: Manual and undocumented",
        content:
          "Configuration changes are made directly in production with no version control, no test environment validation, and no documented change process. Most legacy TC environments start here. Risk is high and every change is essentially a one-off, unrepeatable event with no audit trail.",
      },
      {
        heading: "Level 2: Version-controlled, manually deployed",
        content:
          "BMIDE templates and workflow configuration are captured in Git, but deployment to each environment is still a manual process — someone exports, someone imports, someone manually verifies. This level captures change history (valuable on its own) without yet gaining deployment speed or consistency benefits.",
      },
      {
        heading: "Level 3: Automated deployment, manual testing",
        content:
          "Deployment is scripted and runs through a pipeline, but test execution after deployment is still manual — someone clicks through the application to verify it works. This level gains deployment consistency but is still gated by manual testing capacity, limiting deployment frequency.",
      },
      {
        heading: "Level 4: Full CI/CD with automated test gates",
        content:
          "Deployment and testing are both automated and pipeline-integrated — a BMIDE change triggers automated deployment to test, automated test suite execution, and promotion gated on test results, with manual approval reserved only for the final production promotion. This is the practical ceiling for most TC organizations and a realistic 12–18 month journey from Level 1.",
      },
    ],
    keyTakeaways: [
      "Most legacy TC environments start at Level 1 — manual, undocumented, no version control",
      "Level 2 (version control without automated deployment) is a valuable, achievable first milestone",
      "Level 3 automates deployment but is still gated by manual testing capacity",
      "Level 4 (full CI/CD with automated gates) is realistic within 12–18 months for most organizations",
    ],
    relatedLinks: [
      { label: "DevOps Consultation", href: "/solutions/devops-consultation" },
      { label: "BMIDE CI/CD Pipeline", href: "/devops/bmide-ci-cd-pipeline" },
      { label: "CI/CD Test Gates", href: "/testing/ci-cd-test-gates-teamcenter" },
    ],
    faq: [
      {
        q: "Can we skip levels and go straight to full CI/CD?",
        a: "Technically yes, but we don't recommend it — each level builds organizational habits (version control discipline, then deployment automation trust, then test automation reliability) that the next level depends on. Skipping levels usually means rebuilding that foundation under pressure later.",
      },
    ],
  },

  "release-management-teamcenter": {
    metaTitle: "Release Management for Teamcenter Configuration | Tattva PLM",
    metaDescription:
      "Structuring release management for Teamcenter — release cadence, change batching, communication, and coordinating BMIDE releases with business calendars.",
    h1: "Release Management for Teamcenter",
    tagline: "Coordinating what gets deployed, when, and how users find out.",
    body: [
      {
        heading: "Choosing a release cadence",
        content:
          "Continuous deployment (every validated change ships immediately) works well for low-risk changes like minor AWC panel adjustments, but most TC organizations adopt a scheduled release cadence (biweekly or monthly) for BMIDE and workflow changes — batching changes gives users predictable change windows and avoids constant minor disruption to established workflows.",
      },
      {
        heading: "Change batching and release scope",
        content:
          "A release should bundle a defined, tested set of changes rather than shipping whatever happens to be ready on the release date — this means establishing a release scope freeze date ahead of the actual release, after which new changes wait for the next release rather than being rushed in.",
      },
      {
        heading: "Coordinating with business calendars",
        content:
          "TC releases should avoid major business events — quarter-end close, peak production periods, major program milestones — when user availability for any post-release issue triage is limited and the cost of a problem is highest. This coordination requires release management to have visibility into the business calendar, not just the engineering one.",
      },
      {
        heading: "Release communication",
        content:
          "Every release should have user-facing release notes — what changed, who it affects, any action required — communicated before the release, not discovered by users encountering unexpected behavior. Even minor changes benefit from this; the absence of warning is what erodes user trust in the system more than the change itself.",
      },
    ],
    keyTakeaways: [
      "Most TC organizations should use a scheduled cadence (biweekly/monthly) rather than continuous deployment for BMIDE changes",
      "Establish a scope freeze date before each release — don't rush late changes into an already-planned release",
      "Avoid scheduling releases during business-critical periods like quarter-end close or peak production",
      "Communicate user-facing release notes before every release, even for minor changes",
    ],
    relatedLinks: [
      { label: "Branching Strategy for BMIDE", href: "/devops/branching-strategy-bmide" },
      { label: "Environment Promotion", href: "/devops/environment-promotion-teamcenter" },
      { label: "DevOps Maturity Model", href: "/devops/devops-maturity-model-teamcenter" },
    ],
    faq: [
      {
        q: "Should emergency fixes follow the same release cadence?",
        a: "No — emergency fixes for production-impacting issues should have a separate, expedited hotfix path that bypasses the normal release cadence while still going through automated testing, rather than waiting for the next scheduled release window.",
      },
    ],
  },

  "branching-strategy-bmide": {
    metaTitle: "Git Branching Strategy for BMIDE | Tattva PLM",
    metaDescription:
      "Choosing a Git branching strategy for BMIDE configuration — why trunk-based development with short-lived branches works better than GitFlow for TC.",
    h1: "Branching Strategy for BMIDE",
    tagline: "Why typical software branching models don't translate cleanly to BMIDE.",
    body: [
      {
        heading: "Why GitFlow struggles with BMIDE",
        content:
          "GitFlow's long-lived develop and release branches assume code merges reasonably well across parallel branches. BMIDE's XML-based template export doesn't diff or merge cleanly the way typical source code does — a long-lived branch with significant BMIDE changes diverging from main creates merge conflicts that are difficult to resolve correctly, because the conflict resolution requires understanding the semantic meaning of the data model change, not just textual diffing.",
      },
      {
        heading: "Trunk-based development for BMIDE",
        content:
          "We recommend trunk-based development: short-lived feature branches (days, not weeks) that merge to main frequently, with main always being in a deployable state validated by the CI pipeline. This minimizes the window where BMIDE changes diverge significantly enough to cause difficult merges.",
      },
      {
        heading: "Feature flags instead of long-lived branches",
        content:
          "For BMIDE changes that need to be developed over a longer period without going live immediately, we use feature flags (configuration that disables the new item type or workflow from being used in production while still deploying the underlying data model change) rather than keeping a long-lived branch — this keeps main mergeable while still allowing incremental, hidden work-in-progress changes.",
      },
      {
        heading: "Handling unavoidable parallel work",
        content:
          "When parallel BMIDE work genuinely can't be avoided (two teams making structural changes simultaneously), we coordinate explicitly through a shared change log and frequent sync meetings rather than relying on Git merge tooling to resolve BMIDE conflicts automatically — the coordination needs to happen at the human/process level for this artifact type.",
      },
    ],
    keyTakeaways: [
      "BMIDE's XML format doesn't merge cleanly across long-lived branches — GitFlow's model doesn't fit well",
      "Use trunk-based development with short-lived (days, not weeks) feature branches",
      "Use feature flags rather than long-lived branches for incremental work that isn't ready to go live",
      "Coordinate unavoidable parallel BMIDE work through process and communication, not Git merge tooling alone",
    ],
    relatedLinks: [
      { label: "Git Version Control for TC Config", href: "/devops/git-version-control-teamcenter-config" },
      { label: "BMIDE CI/CD Pipeline", href: "/devops/bmide-ci-cd-pipeline" },
    ],
    faq: [
      {
        q: "Is trunk-based development realistic for a large TC team with many concurrent changes?",
        a: "Yes, but it requires discipline around branch lifetime and frequent integration — the larger the team, the more important it is to keep branches short-lived and to invest in the automated test gate that lets main stay continuously deployable.",
      },
    ],
  },

  "automated-rollback-teamcenter": {
    metaTitle: "Automated Rollback Strategy for Teamcenter | Tattva PLM",
    metaDescription:
      "Designing automated rollback for Teamcenter deployments — BMIDE rollback limitations, data migration rollback, and what's actually reversible.",
    h1: "Automated Rollback for Teamcenter",
    tagline: "Understanding what can and can't be automatically rolled back in a TC deployment.",
    body: [
      {
        heading: "Why TC rollback is harder than typical application rollback",
        content:
          "Rolling back a stateless web application typically means redeploying the previous code version. TC's BMIDE changes alter the underlying data model — if data has been created against the new schema (a new attribute populated, a new item type instantiated) before a rollback decision is made, simply reverting the BMIDE template doesn't safely undo that data, creating orphaned or inconsistent records.",
      },
      {
        heading: "What rolls back cleanly",
        content:
          "Pure additive BMIDE changes (a new optional attribute, a new item type not yet in use) roll back cleanly because no production data depends on them yet. AWC configuration changes (declarative UI panels) generally roll back cleanly since they're presentation-layer, not data-layer. Workflow template changes are safe to roll back if no process instances have started on the new template version.",
      },
      {
        heading: "What requires a forward-fix instead",
        content:
          "Changes where production data has already been created against the new schema — a required attribute added and populated, items created under a new type — generally can't be cleanly rolled back without data loss. For these, the safer path is a forward-fix (correcting the issue with a new change) rather than attempting to revert, which is why pre-deployment validation matters more for these change types.",
      },
      {
        heading: "Designing for rollback from the start",
        content:
          "The practical lesson is to design deployments to minimize the rollback-difficult category: deploy new attributes as optional initially, gate new workflow usage behind a feature flag until validated, and sequence deployments so data-dependent changes happen only after the underlying structural change has been validated in production for a period — this reduces how often you're forced into a forward-fix-only situation.",
      },
    ],
    keyTakeaways: [
      "TC rollback is harder than typical app rollback because BMIDE changes alter the data model, not just code",
      "Purely additive, not-yet-used BMIDE and AWC changes generally roll back cleanly",
      "Changes with production data already created against the new schema usually require a forward-fix, not rollback",
      "Design deployments (optional attributes first, feature-flagged workflows) to minimize rollback-difficult changes",
    ],
    relatedLinks: [
      { label: "Environment Promotion", href: "/devops/environment-promotion-teamcenter" },
      { label: "Smoke Testing for Upgrades", href: "/testing/smoke-testing-teamcenter-upgrade" },
    ],
    faq: [
      {
        q: "Can we automate rollback the same way we automate deployment?",
        a: "Partially. We script automated rollback for the change categories that roll back cleanly (additive, not-yet-used changes), but rollback for data-dependent changes requires human judgment about data impact, so we treat fully automated rollback as achievable for a subset of changes, not the general case.",
      },
    ],
  },

  "devsecops-teamcenter": {
    metaTitle: "DevSecOps for Teamcenter Pipelines | Tattva PLM",
    metaDescription:
      "Integrating security into the Teamcenter DevOps pipeline — credential scanning, dependency checks, and ACL validation as automated pipeline stages.",
    h1: "DevSecOps for Teamcenter",
    tagline: "Building security checks into the pipeline instead of treating them as a separate gate.",
    body: [
      {
        heading: "Why DevSecOps matters specifically for TC",
        content:
          "Teamcenter holds an organization's most sensitive intellectual property, making security regressions in its configuration pipeline particularly costly. DevSecOps for TC means embedding security validation into the same automated pipeline that handles deployment and functional testing, rather than treating security review as a separate, slower, periodic audit disconnected from day-to-day deployment.",
      },
      {
        heading: "Credential and secrets scanning",
        content:
          "Pipeline stages should scan every commit for accidentally committed credentials — integration service account passwords, API keys, database connection strings — before they reach a shared repository, using automated secret-scanning tools integrated into the Azure DevOps pipeline rather than relying on developers remembering not to commit secrets.",
      },
      {
        heading: "Automated ACL regression checks",
        content:
          "As covered in our security testing guidance, ACL changes need testing for both intended restriction and unintended over-permissioning of unrelated roles — this check should run as an automated pipeline stage on every BMIDE change touching access control, not as a manual periodic review that happens long after changes are already in production.",
      },
      {
        heading: "Dependency and integration credential hygiene",
        content:
          "Pipeline stages should flag integration service accounts with overly broad permissions or credentials that haven't been rotated within policy — automating this check makes credential hygiene a continuous property of the environment rather than something discovered only during an annual security audit.",
      },
    ],
    keyTakeaways: [
      "Embed security validation into the regular deployment pipeline, not as a separate periodic audit",
      "Automated secret-scanning on every commit catches accidentally committed credentials before they spread",
      "Run ACL regression checks as an automated pipeline stage on every access-control-related BMIDE change",
      "Automate integration credential hygiene checks (scope, rotation) as a continuous pipeline property",
    ],
    relatedLinks: [
      { label: "Security Testing for Teamcenter", href: "/testing/security-testing-teamcenter" },
      { label: "DevOps Consultation", href: "/solutions/devops-consultation" },
    ],
    faq: [
      {
        q: "Does DevSecOps slow down our deployment pipeline?",
        a: "Well-implemented automated security checks add minimal time (seconds to low minutes) compared to manual periodic security review, and catch issues far earlier — the net effect is usually faster overall delivery, not slower, because issues are caught and fixed while context is fresh rather than during a disconnected later audit.",
      },
    ],
  },

  "monitoring-observability-teamcenter": {
    metaTitle: "Monitoring & Observability for Teamcenter | Tattva PLM",
    metaDescription:
      "Setting up monitoring and observability for Teamcenter production environments — application, database, and integration health metrics worth tracking.",
    h1: "Monitoring & Observability for Teamcenter",
    tagline: "Knowing about problems before users report them.",
    body: [
      {
        heading: "Why TC needs dedicated monitoring",
        content:
          "Generic server monitoring (CPU, memory, disk) catches infrastructure-level problems but misses TC-specific health signals — workflow tasks stuck in a queue, integration sync failures with ERP, or BOM load times degrading gradually. A monitoring strategy purpose-built for TC tracks the metrics that actually predict user-facing problems.",
      },
      {
        heading: "Application-layer metrics worth tracking",
        content:
          "Key TC application metrics: active session count and login success/failure rate, workflow task queue depth and average completion time, SOA API response time percentiles, and FSC cache hit rate for JT/thumbnail delivery. Trending these over time surfaces gradual degradation before it becomes a full outage.",
      },
      {
        heading: "Integration health monitoring",
        content:
          "TC-ERP and TC-MES integrations need dedicated monitoring for sync failure rate and processing lag — a silently failing integration (where TC transactions queue up without erroring loudly) can go unnoticed for days without explicit monitoring, causing a backlog of unsynced BOM or change data that's painful to reconcile later.",
      },
      {
        heading: "Alerting and on-call design",
        content:
          "Alerts should be tuned to actionable thresholds, not raw metric crossings — alerting on every momentary CPU spike trains the on-call team to ignore alerts, while alerting on sustained degradation (e.g., 'workflow queue depth above threshold for 15+ minutes') produces signal worth acting on. We design alerting rules collaboratively with the team that will actually be paged.",
      },
    ],
    keyTakeaways: [
      "Generic infrastructure monitoring misses TC-specific health signals — build TC-aware monitoring deliberately",
      "Track workflow queue depth, SOA response times, and FSC cache hit rate as leading indicators",
      "Monitor integration sync failure rate explicitly — silent integration failures can go unnoticed for days",
      "Tune alert thresholds to sustained degradation, not momentary spikes, to avoid alert fatigue",
    ],
    relatedLinks: [
      { label: "Performance Tuning", href: "/topics/teamcenter-performance-tuning" },
      { label: "TC Managed Services", href: "/solutions/teamcenter-managed-services" },
    ],
    faq: [
      {
        q: "What monitoring tools integrate well with Teamcenter?",
        a: "We typically integrate TC server logs and JVM metrics into standard observability platforms (Azure Monitor, Datadog, or Grafana/Prometheus stacks) using log shipping and a custom metrics exporter for TC-specific application metrics that aren't exposed by default.",
      },
    ],
  },

  "blue-green-deployment-teamcenter": {
    metaTitle: "Blue-Green Deployment for Teamcenter | Tattva PLM",
    metaDescription:
      "Applying blue-green deployment patterns to Teamcenter upgrades — what's feasible given TC's stateful database and file volume architecture.",
    h1: "Blue-Green Deployment for Teamcenter",
    tagline: "What blue-green deployment looks like for a stateful, database-backed enterprise application.",
    body: [
      {
        heading: "Why pure blue-green is harder for TC than for stateless apps",
        content:
          "Blue-green deployment for stateless web applications is straightforward — both environments share a database, and traffic simply switches between two identical application versions. TC's database schema and BMIDE configuration are tightly coupled to a specific application version, making the 'switch traffic between two live environments' model harder to apply literally without a database compatible across both versions simultaneously.",
      },
      {
        heading: "What's feasible: application-tier blue-green",
        content:
          "For AWC and application-server-only changes (not BMIDE/database schema changes), a true blue-green pattern works well — deploy the new AWC version to a parallel environment, validate it against the same production database, and switch load balancer traffic once validated, with instant rollback by switching traffic back if issues appear.",
      },
      {
        heading: "Database-coupled changes need a different pattern",
        content:
          "For BMIDE/schema changes, we use a variant: deploy and validate the new version against a synchronized copy of production data in a parallel environment, then perform a planned cutover (brief downtime window) rather than a live traffic switch — this is more like a well-rehearsed, fast cutover than a true zero-downtime blue-green switch, but achieves similar risk reduction through pre-validation against realistic data.",
      },
      {
        heading: "When the effort is worth it",
        content:
          "Full blue-green-style infrastructure investment is most worthwhile for organizations with strict uptime requirements (24x7 multi-site manufacturing operations) where even a short planned maintenance window is costly — for organizations with a natural low-usage window (overnight, weekend), the investment in parallel environment infrastructure may not be justified relative to a well-executed traditional maintenance window deployment.",
      },
    ],
    keyTakeaways: [
      "True blue-green works well for AWC/application-tier-only changes sharing the same production database",
      "BMIDE/schema changes need a cutover-style variant, not a live traffic switch, due to database coupling",
      "The cutover variant still gains pre-validation benefits even without zero-downtime traffic switching",
      "Full blue-green infrastructure investment is most justified for organizations without a natural low-usage window",
    ],
    relatedLinks: [
      { label: "Environment Promotion", href: "/devops/environment-promotion-teamcenter" },
      { label: "Automated Rollback", href: "/devops/automated-rollback-teamcenter" },
    ],
    faq: [
      {
        q: "Is blue-green deployment realistic for an on-premise Teamcenter environment?",
        a: "It's more naturally suited to cloud or virtualized infrastructure where spinning up a parallel environment is fast and cost-effective, but on-premise organizations with sufficient virtualization capacity can apply the same pattern — it's more about infrastructure flexibility than the deployment location itself.",
      },
    ],
  },

  "devops-team-structure-plm": {
    metaTitle: "DevOps Team Structure for PLM Organizations | Tattva PLM",
    metaDescription:
      "Structuring a DevOps capability within a PLM/Teamcenter organization — roles, skills, and how it differs from a traditional TC administration team.",
    h1: "DevOps Team Structure for PLM Organizations",
    tagline: "The roles and skills a TC DevOps capability actually needs.",
    body: [
      {
        heading: "How this differs from a traditional TC admin team",
        content:
          "A traditional TC administration team focuses on day-to-day operations — user management, server health, BMIDE changes applied manually. A DevOps-capable team adds skills the traditional model doesn't require: pipeline scripting, infrastructure as code, and test automation — meaning a TC DevOps initiative is partly a skills investment, not just a tooling purchase.",
      },
      {
        heading: "Core roles needed",
        content:
          "A minimal TC DevOps capability needs: a TC/BMIDE specialist who understands the data model deeply, a DevOps/pipeline engineer comfortable with Azure DevOps YAML and scripting, and a test automation engineer building and maintaining the Playwright/API test suites. In smaller organizations, one or two people may cover multiple roles; in larger ones, these become distinct specializations.",
      },
      {
        heading: "Building vs. buying the capability",
        content:
          "Organizations without existing DevOps skill internally typically start by partnering with a specialist firm to build the initial pipeline and test automation foundation, while training internal staff to maintain and extend it going forward — building this capability entirely from scratch internally, with no outside expertise, usually takes considerably longer and risks foundational mistakes that are expensive to unwind later.",
      },
      {
        heading: "Organizational placement",
        content:
          "TC DevOps capability works best embedded within or tightly partnered with the PLM/engineering systems team, rather than sitting in a general corporate IT DevOps function unfamiliar with TC-specific concerns — generic DevOps engineers without TC domain knowledge struggle with the data-model-coupling issues unique to BMIDE-based deployment.",
      },
    ],
    keyTakeaways: [
      "TC DevOps requires skills (pipeline scripting, IaC, test automation) beyond traditional TC administration",
      "Minimal capability needs a BMIDE specialist, a pipeline engineer, and a test automation engineer",
      "Partnering with specialists to build the initial foundation while training internal staff is usually faster than building from scratch",
      "TC DevOps capability works best embedded with the PLM team, not a generic corporate IT DevOps function",
    ],
    relatedLinks: [
      { label: "DevOps Consultation", href: "/solutions/devops-consultation" },
      { label: "DevOps Maturity Model", href: "/devops/devops-maturity-model-teamcenter" },
      { label: "TC Managed Services", href: "/solutions/teamcenter-managed-services" },
    ],
    faq: [
      {
        q: "How many people do we need to build a TC DevOps capability?",
        a: "A mid-market organization can start with 1–2 dedicated people (often combining roles) supplemented by specialist consulting for the initial pipeline build, scaling to a 3–5 person capability as deployment frequency and environment complexity grow.",
      },
    ],
  },

  "github-actions-vs-azure-devops-teamcenter": {
    metaTitle: "GitHub Actions vs Azure DevOps for Teamcenter | Tattva PLM",
    metaDescription:
      "Comparing GitHub Actions and Azure DevOps for Teamcenter CI/CD pipelines — feature differences, enterprise fit, and which to choose for PLM delivery.",
    h1: "GitHub Actions vs Azure DevOps for Teamcenter",
    tagline: "Two strong CI/CD platforms — which fits a TC delivery pipeline better.",
    body: [
      {
        heading: "Why this comparison matters for TC organizations",
        content:
          "Most enterprise manufacturers already have an existing Microsoft enterprise agreement and Azure presence, making Azure DevOps a natural default, but GitHub Actions has gained significant adoption, especially in organizations standardizing source control on GitHub rather than Azure Repos. The choice affects pipeline syntax, available integrations, and where your TC deployment automation will live long-term.",
      },
      {
        heading: "Feature comparison for TC pipeline needs",
        content:
          "Azure DevOps offers tightly integrated Boards (work item tracking) and Test Plans alongside pipelines, useful for organizations wanting an all-in-one ALM platform. GitHub Actions offers a larger public marketplace of pre-built actions and tighter integration if your organization already uses GitHub for source control and issue tracking. For the core pipeline scripting itself (YAML-based stages, environment approval gates), both platforms are functionally comparable for TC deployment automation.",
      },
      {
        heading: "Enterprise governance considerations",
        content:
          "Organizations with strict change management and audit requirements often favor Azure DevOps's mature environment approval gates and integrated work item linking, which ties deployments directly to tracked change requests — GitHub Actions can achieve similar governance through its own environment protection rules and integration with GitHub Issues, but the out-of-box experience leans more toward developer workflow than formal change management.",
      },
      {
        heading: "Our recommendation approach",
        content:
          "We don't have a universal recommendation — we recommend Azure DevOps for organizations already invested in the Microsoft/Azure ecosystem with formal change management needs, and GitHub Actions for organizations whose broader engineering organization has already standardized on GitHub. Migrating between them later is possible but adds unnecessary cost if the initial choice aligns with your existing toolchain.",
      },
    ],
    keyTakeaways: [
      "Existing Microsoft/Azure investment is the strongest practical factor favoring Azure DevOps",
      "GitHub Actions fits better when your broader engineering org has already standardized on GitHub",
      "Both platforms are functionally comparable for core TC pipeline scripting needs",
      "Azure DevOps's Boards/Test Plans integration favors organizations wanting formal, audit-friendly change management",
    ],
    relatedLinks: [
      { label: "Azure DevOps for TC", href: "/solutions/azure-devops" },
      { label: "GitHub Actions Integration", href: "/integrations/github-actions" },
      { label: "Azure DevOps vs Jenkins", href: "/compare/azure-devops-vs-jenkins-teamcenter" },
    ],
    faq: [
      {
        q: "Can we use GitHub for source control and Azure DevOps for pipelines?",
        a: "Yes, this is a common and well-supported combination — Azure Pipelines connects to GitHub repositories natively, letting you keep GitHub as your source control platform while using Azure DevOps's pipeline and environment governance features.",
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
    alternates: { canonical: `${SITE_URL}/devops/${slug}` },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: `${SITE_URL}/devops/${slug}`,
    },
  };
}

export default async function DevOpsGuidePage({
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
      { "@type": "ListItem", position: 2, name: "DevOps", item: `${SITE_URL}/devops` },
      { "@type": "ListItem", position: 3, name: data.h1, item: `${SITE_URL}/devops/${slug}` },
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
            <Link href="/devops" className="hover:text-white">DevOps</Link>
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
        <h2 className="text-3xl font-bold mb-4">Ready to bring DevOps discipline to your TC environment?</h2>
        <p className="text-white/80 mb-8 max-w-xl mx-auto">
          Talk to a Teamcenter DevOps specialist about your pipeline.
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
