export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3341" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-334-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.officesupervisioncoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3341" as const;
export const ONTOLOGY_DISPLAY_NAME = "Office Supervision Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent office-supervision practice where a governor-gated actor manages task-record filing, shift-board updates, and supply-closet restocking under ISCO-08 3341." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/office-supervision-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TaskRecord": "entityId",
  "ShiftBoardEntry": "entityId",
  "SupplyClosetItem": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId",
  "CoordinationStaff": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "file-task-record": {
    "objectType": "TaskRecord",
    "primaryKey": "entityId"
  },
  "update-shift-board": {
    "objectType": "ShiftBoardEntry",
    "primaryKey": "entityId"
  },
  "restock-supply-closet": {
    "objectType": "SupplyClosetItem",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "escalate-for-approval": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
