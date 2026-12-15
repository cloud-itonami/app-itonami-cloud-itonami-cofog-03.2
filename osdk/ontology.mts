import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-cofog-03.2 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFireHazardSurvey = defineObject({
  apiName: "FireHazardSurvey",
  displayName: "Fire Hazard Survey",
  pluralDisplayName: "Fire Hazard Surveys",
  description: "A single on-site fire-hazard survey record produced by the inspection robot, capturing thermal, smoke, and vegetation-density measurements at a building or parcel.",
  primaryKeyPropertyApiName: "surveyId",
  titlePropertyApiName: "surveyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    surveyId: str(),
    buildingAddress: str(),
    thermalPeakCelsius: dbl(),
    smokeDensityIndex: dbl(),
    vegetationDensityScore: dbl(),
    surveyTimestamp: ts(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionProposal = defineObject({
  apiName: "InspectionProposal",
  displayName: "Inspection Proposal",
  pluralDisplayName: "Inspection Proposals",
  description: "A propose-only coordination artifact emitted by the InspectionAdvisor, containing recommended inspection actions that require governor approval before execution.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    proposedOperation: str(),
    riskScore: dbl(),
    confidenceLevel: dbl(),
    proposalTimestamp: ts(),
    requiresHumanApproval: bool(),
    surveyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "The outcome of the Fire-Risk Governor's twelve-check evaluation on a proposal, recording whether the proposal was approved, held, or rejected.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    checksPassed: int(),
    checksFailed: int(),
    decisionTimestamp: ts(),
    governorState: str(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only audit record in the immutable ledger, capturing every state transition and decision for full traceability.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventSequence: int(),
    eventType: str(),
    eventPayloadHash: str(),
    eventTimestamp: ts(),
    actorIdentity: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReinspectionSchedule = defineObject({
  apiName: "ReinspectionSchedule",
  displayName: "Reinspection Schedule",
  pluralDisplayName: "Reinspection Schedules",
  description: "A scheduled follow-up inspection triggered by a hazard escalation, tracking the timeline and status of the reinspection cycle.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    originalSurveyId: str(),
    scheduledDate: ts(),
    urgencyLevel: str(),
    scheduleStatus: str(),
    isOverdue: bool(),
    decisionId: str(),
    surveyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSurveyProducedProposal = defineLink({
  apiName: "surveyProducedProposal",
  one: {
    object: objFireHazardSurvey,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionProposal,
    metadata: {
      apiName: "sourceSurvey",
      displayName: "sourceSurvey",
      pluralDisplayName: "sourceSurvey",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "surveyId",
});

export const linkProposalEvaluatedByGovernor = defineLink({
  apiName: "proposalEvaluatedByGovernor",
  one: {
    object: objInspectionProposal,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "evaluatedProposal",
      displayName: "evaluatedProposal",
      pluralDisplayName: "evaluatedProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkDecisionRecordedInLedger = defineLink({
  apiName: "decisionRecordedInLedger",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceDecision",
      displayName: "sourceDecision",
      pluralDisplayName: "sourceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkHazardEscalationScheduled = defineLink({
  apiName: "hazardEscalationScheduled",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "reinspectionSchedules",
      displayName: "reinspectionSchedules",
      pluralDisplayName: "reinspectionSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReinspectionSchedule,
    metadata: {
      apiName: "triggeringDecision",
      displayName: "triggeringDecision",
      pluralDisplayName: "triggeringDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkSurveyReferencedBySchedule = defineLink({
  apiName: "surveyReferencedBySchedule",
  one: {
    object: objFireHazardSurvey,
    metadata: {
      apiName: "reinspectionSchedules",
      displayName: "reinspectionSchedules",
      pluralDisplayName: "reinspectionSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReinspectionSchedule,
    metadata: {
      apiName: "originalSurvey",
      displayName: "originalSurvey",
      pluralDisplayName: "originalSurvey",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "surveyId",
});

export const actionLogInspectionRecord = defineCreateObjectAction({
  objectType: objFireHazardSurvey,
  apiName: "log-inspection-record",
  displayName: "Log Inspection Record",
  description: "Creates a new FireHazardSurvey record from robot sensor telemetry, capturing thermal, smoke, and vegetation-density measurements for a building or parcel.",
  status: "active",
  parameterConfiguration: {
    surveyId: reqStr(),
    buildingAddress: reqStr(),
    thermalPeakCelsius: reqDbl(),
    smokeDensityIndex: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitInspectionProposal = defineCreateObjectAction({
  objectType: objInspectionProposal,
  apiName: "emit-inspection-proposal",
  displayName: "Emit Inspection Proposal",
  description: "Generates a propose-only InspectionProposal from the InspectionAdvisor based on survey data, computing risk score and confidence level for governor review.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    proposedOperation: reqStr(),
    riskScore: reqDbl(),
    confidenceLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "render-governor-decision",
  displayName: "Render Governor Decision",
  description: "Executes the twelve governor checks against a proposal and produces a decision outcome (approve, hold, or reject) with full check-by-check results.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    checksPassed: reqInt(),
    checksFailed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new immutable entry to the append-only audit ledger, recording the event type, payload hash, and actor identity for full traceability.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventSequence: reqInt(),
    eventType: reqStr(),
    eventPayloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleReinspection = defineCreateObjectAction({
  objectType: objReinspectionSchedule,
  apiName: "schedule-reinspection",
  displayName: "Schedule Reinspection",
  description: "Creates a ReinspectionSchedule linked to an original survey and triggering decision, setting the planned date and urgency level for follow-up inspection.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    originalSurveyId: reqStr(),
    scheduledDate: reqTs(),
    urgencyLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
