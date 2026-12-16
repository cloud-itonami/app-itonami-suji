export const REPO_FULL_NAME = "cloud-itonami/app-itonami-suji" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-suji-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sujipostureload" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSuji" as const;
export const ONTOLOGY_DISPLAY_NAME = "Suji Posture Load Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the suji posture-to-load pipeline: joint angles, forward kinematics, inverse dynamics, cervical compression, moment arms, muscle recruitment, and strain dose tracking." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "sujiPostureLoadToRepositoryAnchor",
    "fromObject": "SujiPosture",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "sujiPostureLoadToCanonicalParent",
    "fromObject": "SujiPosture",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/suji-posture-load-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SujiPosture": "entityId",
  "KinematicChain": "entityId",
  "CervicalLoad": "entityId",
  "MuscleRecruitment": "entityId",
  "StrainDose": "entityId",
  "EvidenceArtifact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-posture": {
    "objectType": "SujiPosture",
    "primaryKey": "entityId"
  },
  "compute-kinematic-chain": {
    "objectType": "KinematicChain",
    "primaryKey": "entityId"
  },
  "solve-cervical-load": {
    "objectType": "CervicalLoad",
    "primaryKey": "entityId"
  },
  "run-muscle-recruitment": {
    "objectType": "MuscleRecruitment",
    "primaryKey": "entityId"
  },
  "accumulate-strain-dose": {
    "objectType": "StrainDose",
    "primaryKey": "entityId"
  },
  "capture-evidence": {
    "objectType": "EvidenceArtifact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
