export const REPO_FULL_NAME = "cloud-itonami/app-itonami-suji" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-suji-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sujipostureload" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSuji" as const;
export const ONTOLOGY_DISPLAY_NAME = "Suji Posture Load Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking posture-based musculoskeletal load analysis sessions, evidence artifacts, and simulation profiles within the kami-app-suji browser application." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/suji-posture-load-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PostureSession": "entityId",
  "EvidenceArtifact": "entityId",
  "SimulationProfile": "entityId",
  "TaskDefinition": "entityId",
  "LoadCalculation": "entityId",
  "DeviceVerification": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "run-posture-analysis": {
    "objectType": "PostureSession",
    "primaryKey": "entityId"
  },
  "capture-evidence": {
    "objectType": "EvidenceArtifact",
    "primaryKey": "entityId"
  },
  "activate-simulation-profile": {
    "objectType": "SimulationProfile",
    "primaryKey": "entityId"
  },
  "validate-task-definition": {
    "objectType": "TaskDefinition",
    "primaryKey": "entityId"
  },
  "execute-device-verification": {
    "objectType": "DeviceVerification",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
