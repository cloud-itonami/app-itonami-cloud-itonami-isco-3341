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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3341 under ADR-2608130100 and ADR-0093.",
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

export const objTaskRecord = defineObject({
  apiName: "TaskRecord",
  displayName: "Task Record",
  pluralDisplayName: "Task Records",
  description: "A filed coordination task tracked by the office-supervision actor, representing work items assigned to office staff.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskTitle: str(),
    taskStatus: str(),
    priorityLevel: int(),
    assignedStaffId: str(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShiftBoardEntry = defineObject({
  apiName: "ShiftBoardEntry",
  displayName: "Shift Board Entry",
  pluralDisplayName: "Shift Board Entrys",
  description: "A single shift assignment on the office coordination shift board, managed by the supervision actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    staffId: str(),
    shiftDate: ts(),
    shiftStart: ts(),
    shiftEnd: ts(),
    isConfirmed: bool(),
    coverageScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyClosetItem = defineObject({
  apiName: "SupplyClosetItem",
  displayName: "Supply Closet Item",
  pluralDisplayName: "Supply Closet Items",
  description: "An inventory item tracked in the office supply closet, with restocking managed by the coordination actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemName: str(),
    currentStock: int(),
    reorderThreshold: int(),
    unitCost: dbl(),
    lastRestockedAt: ts(),
    isLowStock: bool(),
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
  description: "A decision record produced by the OfficeSupervisionGovernor during the :govern phase of the actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    governorId: str(),
    reasoning: str(),
    confidenceScore: dbl(),
    decidedAt: ts(),
    requiresApproval: bool(),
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
  description: "An immutable audit record in the coordination ledger, capturing state transitions and actions taken by the actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelinePhase: str(),
    actorId: str(),
    eventSummary: str(),
    occurredAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoordinationStaff = defineObject({
  apiName: "CoordinationStaff",
  displayName: "Coordination Staff",
  pluralDisplayName: "Coordination Staffs",
  description: "A staff member registered in the office supervision practice, tracked for shift scheduling and task assignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    staffName: str(),
    roleCategory: str(),
    isActive: bool(),
    identityHash: str(),
    joinedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTaskAssignedToStaff = defineLink({
  apiName: "taskAssignedToStaff",
  one: {
    object: objTaskRecord,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoordinationStaff,
    metadata: {
      apiName: "taskRecords",
      displayName: "taskRecords",
      pluralDisplayName: "taskRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftBoardForStaff = defineLink({
  apiName: "shiftBoardForStaff",
  one: {
    object: objShiftBoardEntry,
    metadata: {
      apiName: "shiftEntries",
      displayName: "shiftEntries",
      pluralDisplayName: "shiftEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoordinationStaff,
    metadata: {
      apiName: "shiftBoardRecords",
      displayName: "shiftBoardRecords",
      pluralDisplayName: "shiftBoardRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionForTask = defineLink({
  apiName: "governorDecisionForTask",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedTasks",
      displayName: "governedTasks",
      pluralDisplayName: "governedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaskRecord,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerForGovernor = defineLink({
  apiName: "auditLedgerForGovernor",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRestockTriggeredByTask = defineLink({
  apiName: "restockTriggeredByTask",
  one: {
    object: objSupplyClosetItem,
    metadata: {
      apiName: "restockingTasks",
      displayName: "restockingTasks",
      pluralDisplayName: "restockingTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaskRecord,
    metadata: {
      apiName: "supplyClosetItems",
      displayName: "supplyClosetItems",
      pluralDisplayName: "supplyClosetItems",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionFileTaskRecord = defineCreateObjectAction({
  objectType: objTaskRecord,
  apiName: "file-task-record",
  displayName: "File Task Record",
  description: "Creates a new task record in the coordination system and routes it through the actor pipeline intake phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskTitle: reqStr(),
    taskStatus: reqStr(),
    priorityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateShiftBoard = defineCreateObjectAction({
  objectType: objShiftBoardEntry,
  apiName: "update-shift-board",
  displayName: "Update Shift Board",
  description: "Creates or modifies a shift board entry, recalculating coverage scores for the affected shift slots.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    staffId: reqStr(),
    shiftDate: reqTs(),
    shiftStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRestockSupplyCloset = defineCreateObjectAction({
  objectType: objSupplyClosetItem,
  apiName: "restock-supply-closet",
  displayName: "Restock Supply Closet",
  description: "Triggers a restocking action for a supply closet item when stock falls below the reorder threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemName: reqStr(),
    currentStock: reqInt(),
    reorderThreshold: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Logs a governor decision during the :govern phase, including confidence score and approval requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    governorId: reqStr(),
    reasoning: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable entry to the audit ledger capturing a state transition or pipeline event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelinePhase: reqStr(),
    actorId: reqStr(),
    eventSummary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateForApproval = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "escalate-for-approval",
  displayName: "Escalate for Approval",
  description: "Flags a governor decision for human-in-the-loop approval, triggering the :request-approval pipeline phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    governorId: reqStr(),
    reasoning: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
