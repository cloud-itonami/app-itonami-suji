import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSujiPosture = defineObject({
  apiName: "SujiPosture",
  displayName: "Posture Configuration",
  pluralDisplayName: "Posture Configurations",
  description: "A named joint-angle configuration representing a specific body posture fed into the forward-kinematics chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postureLabel: str(),
    jointAngles: str(),
    sourceProfile: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKinematicChain = defineObject({
  apiName: "KinematicChain",
  displayName: "Kinematic Chain",
  pluralDisplayName: "Kinematic Chains",
  description: "The 3D spatial arrangement produced by forward kinematics (suji.methods.pose) from a given posture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourcePostureId: str(),
    segmentCount: int(),
    computedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCervicalLoad = defineObject({
  apiName: "CervicalLoad",
  displayName: "Cervical Compression Load",
  pluralDisplayName: "Cervical Compression Loads",
  description: "Computed cervical-spine compression force derived from static inverse dynamics (RNEA gravity term) validated against Hansraj 2014.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chainId: str(),
    compressionForceN: dbl(),
    hansrajRatio: dbl(),
    computedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMuscleRecruitment = defineObject({
  apiName: "MuscleRecruitment",
  displayName: "Muscle Recruitment",
  pluralDisplayName: "Muscle Recruitments",
  description: "Load distribution across antagonist muscle pairs using the Crowninshield-Brand model, producing Hill-type tension and %MVC values.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chainId: str(),
    muscleGroupName: str(),
    tensionN: dbl(),
    percentMvc: dbl(),
    computedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStrainDose = defineObject({
  apiName: "StrainDose",
  displayName: "Strain Dose",
  pluralDisplayName: "Strain Doses",
  description: "Cumulative dose of mechanical strain over a working period, computed via the power-law model (suji.methods.strain).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recruitmentId: str(),
    workHours: dbl(),
    doseValue: dbl(),
    computedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceArtifact = defineObject({
  apiName: "EvidenceArtifact",
  displayName: "Evidence Artifact",
  pluralDisplayName: "Evidence Artifacts",
  description: "A captured verification artifact (JSON check, screenshot, or manifest) produced by the bot or CI pipeline for a specific posture run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    artifactType: str(),
    postureId: str(),
    capturedAt: ts(),
    validationPassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPostureProducesChain = defineLink({
  apiName: "postureProducesChain",
  one: {
    object: objSujiPosture,
    metadata: {
      apiName: "posture",
      displayName: "posture",
      pluralDisplayName: "posture",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKinematicChain,
    metadata: {
      apiName: "chains",
      displayName: "chains",
      pluralDisplayName: "chains",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChainYieldsLoad = defineLink({
  apiName: "chainYieldsLoad",
  one: {
    object: objKinematicChain,
    metadata: {
      apiName: "chain",
      displayName: "chain",
      pluralDisplayName: "chain",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCervicalLoad,
    metadata: {
      apiName: "loads",
      displayName: "loads",
      pluralDisplayName: "loads",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChainDrivesRecruitment = defineLink({
  apiName: "chainDrivesRecruitment",
  one: {
    object: objKinematicChain,
    metadata: {
      apiName: "chainViaChainDrivesRecruitment",
      displayName: "chainViaChainDrivesRecruitment",
      pluralDisplayName: "chainViaChainDrivesRecruitment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMuscleRecruitment,
    metadata: {
      apiName: "recruitments",
      displayName: "recruitments",
      pluralDisplayName: "recruitments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecruitmentAccumulatesDose = defineLink({
  apiName: "recruitmentAccumulatesDose",
  one: {
    object: objMuscleRecruitment,
    metadata: {
      apiName: "recruitment",
      displayName: "recruitment",
      pluralDisplayName: "recruitment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStrainDose,
    metadata: {
      apiName: "doses",
      displayName: "doses",
      pluralDisplayName: "doses",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPostureValidatedByEvidence = defineLink({
  apiName: "postureValidatedByEvidence",
  one: {
    object: objSujiPosture,
    metadata: {
      apiName: "postureViaPostureValidatedByEvidence",
      displayName: "postureViaPostureValidatedByEvidence",
      pluralDisplayName: "postureViaPostureValidatedByEvidence",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceArtifact,
    metadata: {
      apiName: "evidenceArtifacts",
      displayName: "evidenceArtifacts",
      pluralDisplayName: "evidenceArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "sujiPostureLoadToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "sujiPostureLoadGovernedRecords",
      displayName: "sujiPostureLoadGovernedRecords",
      pluralDisplayName: "sujiPostureLoadGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSujiPosture,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "sujiPostureLoadToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "sujiPostureLoadDomainItems",
      displayName: "sujiPostureLoadDomainItems",
      pluralDisplayName: "sujiPostureLoadDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSujiPosture,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterPosture = defineCreateObjectAction({
  objectType: objSujiPosture,
  apiName: "register-posture",
  displayName: "Register Posture",
  description: "Create a new SujiPosture record from a joint-angle configuration, optionally linking to a source profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postureLabel: reqStr(),
    jointAngles: reqStr(),
    sourceProfile: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeKinematicChain = defineCreateObjectAction({
  objectType: objKinematicChain,
  apiName: "compute-kinematic-chain",
  displayName: "Compute Kinematic Chain",
  description: "Run forward kinematics (suji.methods.pose) on a registered posture to produce a 3D segment arrangement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourcePostureId: reqStr(),
    segmentCount: reqInt(),
    computedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSolveCervicalLoad = defineCreateObjectAction({
  objectType: objCervicalLoad,
  apiName: "solve-cervical-load",
  displayName: "Solve Cervical Load",
  description: "Execute static inverse dynamics (RNEA gravity term) on a kinematic chain and validate against Hansraj 2014.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chainId: reqStr(),
    compressionForceN: reqDbl(),
    hansrajRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunMuscleRecruitment = defineCreateObjectAction({
  objectType: objMuscleRecruitment,
  apiName: "run-muscle-recruitment",
  displayName: "Run Muscle Recruitment",
  description: "Distribute load across antagonist pairs via Crowninshield-Brand and compute Hill-type tension and %MVC.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chainId: reqStr(),
    muscleGroupName: reqStr(),
    tensionN: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAccumulateStrainDose = defineCreateObjectAction({
  objectType: objStrainDose,
  apiName: "accumulate-strain-dose",
  displayName: "Accumulate Strain Dose",
  description: "Apply the power-law dose model over a specified work duration to a muscle recruitment result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recruitmentId: reqStr(),
    workHours: reqDbl(),
    doseValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureEvidence = defineCreateObjectAction({
  objectType: objEvidenceArtifact,
  apiName: "capture-evidence",
  displayName: "Capture Evidence",
  description: "Record a verification artifact (JSON check, screenshot, or manifest) linked to a posture run.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    artifactType: reqStr(),
    postureId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
