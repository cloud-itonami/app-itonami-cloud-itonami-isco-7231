export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7231" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-723-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.autorepairpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7231" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Auto Repair Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an ISCO-08 7231 auto-repair shop where a diagnostic and lift-assist robot performs vehicle scanning and component handling under an Auto Repair Governor that gates safety-critica" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/auto-repair-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VehicleRecord": "entityId",
  "DiagnosticScan": "entityId",
  "RepairWorkOrder": "entityId",
  "AutoRepairGovernor": "entityId",
  "ServiceRecord": "entityId",
  "RobotActor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-diagnostic-scan": {
    "objectType": "DiagnosticScan",
    "primaryKey": "entityId"
  },
  "approve-governor-decision": {
    "objectType": "RepairWorkOrder",
    "primaryKey": "entityId"
  },
  "complete-service-record": {
    "objectType": "ServiceRecord",
    "primaryKey": "entityId"
  },
  "calibrate-robot-actor": {
    "objectType": "RobotActor",
    "primaryKey": "entityId"
  },
  "update-governor-policy": {
    "objectType": "AutoRepairGovernor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
