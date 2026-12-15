export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-cofog-03.2" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-cofog-03-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fireriskinspectionrobotics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiCofog032" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fire-Risk Inspection Robotics Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for an independent fire-risk inspection contractor where a robot performs building and vegetation fire-hazard surveys under propose-only coordination with a human-approval inte" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fire-risk-inspection-robotics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FireHazardSurvey": "surveyId",
  "InspectionProposal": "proposalId",
  "GovernorDecision": "decisionId",
  "AuditLedgerEntry": "ledgerEntryId",
  "ReinspectionSchedule": "scheduleId"
} as const;
export const ACTION_BINDINGS = {
  "log-inspection-record": {
    "objectType": "FireHazardSurvey",
    "primaryKey": "surveyId"
  },
  "emit-inspection-proposal": {
    "objectType": "InspectionProposal",
    "primaryKey": "proposalId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "schedule-reinspection": {
    "objectType": "ReinspectionSchedule",
    "primaryKey": "scheduleId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
