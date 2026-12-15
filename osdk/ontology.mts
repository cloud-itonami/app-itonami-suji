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
  description: "Common governed interface for cloud-itonami/app-itonami-suji under ADR-2608130100 and ADR-0093.",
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

export const objPostureSession = defineObject({
  apiName: "PostureSession",
  displayName: "Posture Session",
  pluralDisplayName: "Posture Sessions",
  description: "A single posture analysis session capturing joint angles and computing load distribution via forward kinematics and inverse dynamics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionLabel: str(),
    jointAngles: str(),
    neckCompressionLoad: dbl(),
    totalStrainDose: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceArtifact = defineObject({
  apiName: "EvidenceArtifact",
  displayName: "Evidence Artifact",
  pluralDisplayName: "Evidence Artifacts",
  description: "A captured evidence file (JSON, PNG, or text) produced during a posture analysis run, used for verification and audit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactType: str(),
    filePath: str(),
    captureTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSimulationProfile = defineObject({
  apiName: "SimulationProfile",
  displayName: "Simulation Profile",
  pluralDisplayName: "Simulation Profiles",
  description: "A named configuration profile defining posture parameters, cron schedules, and task definitions for reproducible analysis runs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    itonamiConfig: str(),
    yakuwariConfig: str(),
    cronJobCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaskDefinition = defineObject({
  apiName: "TaskDefinition",
  displayName: "Task Definition",
  pluralDisplayName: "Task Definitions",
  description: "A discrete task specification within a simulation profile, defining posture scenarios or validation checks to execute.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskLabel: str(),
    taskPayload: str(),
    isInvalid: bool(),
    lastRunAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoadCalculation = defineObject({
  apiName: "LoadCalculation",
  displayName: "Load Calculation",
  pluralDisplayName: "Load Calculations",
  description: "A computed load result from the suji physics pipeline, capturing moment arms, muscle recruitment, and Hill-type tension values.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    momentArmLength: dbl(),
    muscleRecruitmentScore: dbl(),
    peakMuscleTension: dbl(),
    percentMvc: dbl(),
    computedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeviceVerification = defineObject({
  apiName: "DeviceVerification",
  displayName: "Device Verification",
  pluralDisplayName: "Device Verifications",
  description: "A verification run targeting a specific device or browser environment, confirming WebGPU/WebGL rendering and simulation fidelity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    devicePlatform: str(),
    verificationScript: str(),
    passRate: dbl(),
    isPassed: bool(),
    ranAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionProducesEvidence = defineLink({
  apiName: "sessionProducesEvidence",
  one: {
    object: objPostureSession,
    metadata: {
      apiName: "evidenceArtifacts",
      displayName: "evidenceArtifacts",
      pluralDisplayName: "evidenceArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceArtifact,
    metadata: {
      apiName: "sourceSession",
      displayName: "sourceSession",
      pluralDisplayName: "sourceSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProfileDefinesTask = defineLink({
  apiName: "profileDefinesTask",
  one: {
    object: objSimulationProfile,
    metadata: {
      apiName: "taskDefinitions",
      displayName: "taskDefinitions",
      pluralDisplayName: "taskDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaskDefinition,
    metadata: {
      apiName: "parentProfile",
      displayName: "parentProfile",
      pluralDisplayName: "parentProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionYieldsLoad = defineLink({
  apiName: "sessionYieldsLoad",
  one: {
    object: objPostureSession,
    metadata: {
      apiName: "loadCalculations",
      displayName: "loadCalculations",
      pluralDisplayName: "loadCalculations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoadCalculation,
    metadata: {
      apiName: "sourceSession",
      displayName: "sourceSession",
      pluralDisplayName: "sourceSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskTriggersVerification = defineLink({
  apiName: "taskTriggersVerification",
  one: {
    object: objTaskDefinition,
    metadata: {
      apiName: "deviceVerifications",
      displayName: "deviceVerifications",
      pluralDisplayName: "deviceVerifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceVerification,
    metadata: {
      apiName: "sourceTask",
      displayName: "sourceTask",
      pluralDisplayName: "sourceTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProfileGovernsSession = defineLink({
  apiName: "profileGovernsSession",
  one: {
    object: objSimulationProfile,
    metadata: {
      apiName: "postureSessions",
      displayName: "postureSessions",
      pluralDisplayName: "postureSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPostureSession,
    metadata: {
      apiName: "governingProfile",
      displayName: "governingProfile",
      pluralDisplayName: "governingProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRunPostureAnalysis = defineCreateObjectAction({
  objectType: objPostureSession,
  apiName: "run-posture-analysis",
  displayName: "Run Posture Analysis",
  description: "Initiates a new posture analysis session by applying joint angles through the suji physics pipeline (forward kinematics, RNEA, muscle recruitment).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionLabel: reqStr(),
    jointAngles: reqStr(),
    neckCompressionLoad: reqDbl(),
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
  description: "Records a verification artifact (JSON results, screen capture, or check log) from a completed analysis run.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactType: reqStr(),
    filePath: reqStr(),
    captureTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateSimulationProfile = defineCreateObjectAction({
  objectType: objSimulationProfile,
  apiName: "activate-simulation-profile",
  displayName: "Activate Simulation Profile",
  description: "Enables a simulation profile and its associated cron jobs for automated posture analysis scheduling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    itonamiConfig: reqStr(),
    yakuwariConfig: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateTaskDefinition = defineCreateObjectAction({
  objectType: objTaskDefinition,
  apiName: "validate-task-definition",
  displayName: "Validate Task Definition",
  description: "Checks a task definition for required posture parameters and flags invalid configurations such as missing joint angles.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskLabel: reqStr(),
    taskPayload: reqStr(),
    isInvalid: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteDeviceVerification = defineCreateObjectAction({
  objectType: objDeviceVerification,
  apiName: "execute-device-verification",
  displayName: "Execute Device Verification",
  description: "Runs a device-specific verification script to confirm WebGPU rendering fidelity and simulation correctness on the target platform.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    devicePlatform: reqStr(),
    verificationScript: reqStr(),
    passRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
