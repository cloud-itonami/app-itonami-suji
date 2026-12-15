import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runPostureAnalysis {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jointAngles: {
      displayName: 'JointAngles';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    neckCompressionLoad: {
      displayName: 'NeckCompressionLoad';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sessionLabel: {
      displayName: 'SessionLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalStrainDose: {
      displayName: 'TotalStrainDose';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiates a new posture analysis session by applying joint angles through the suji physics pipeline (forward kinematics, RNEA, muscle recruitment).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jointAngles: ActionParam.PrimitiveType<'string'>;

    readonly neckCompressionLoad: ActionParam.PrimitiveType<'double'>;

    readonly sessionLabel: ActionParam.PrimitiveType<'string'>;

    readonly totalStrainDose?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new posture analysis session by applying joint angles through the suji physics pipeline (forward kinematics, RNEA, muscle recruitment).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runPostureAnalysis.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runPostureAnalysis.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new posture analysis session by applying joint angles through the suji physics pipeline (forward kinematics, RNEA, muscle recruitment).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jointAngles
 * @param {ActionParam.PrimitiveType<"double">} neckCompressionLoad
 * @param {ActionParam.PrimitiveType<"string">} sessionLabel
 * @param {ActionParam.PrimitiveType<"double">} [totalStrainDose]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runPostureAnalysis extends ActionDefinition<runPostureAnalysis.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runPostureAnalysis';
    description: 'Initiates a new posture analysis session by applying joint angles through the suji physics pipeline (forward kinematics, RNEA, muscle recruitment).';
    displayName: 'Run Posture Analysis';
    modifiedEntities: {
      PostureSession: {
        created: true;
        modified: false;
      };
    };
    parameters: runPostureAnalysis.ParamsDefinition;
    rid: 'ri.action.run-posture-analysis';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-posture-analysis';

    signatures: runPostureAnalysis.Signatures;
  };
  apiName: 'runPostureAnalysis';
  type: 'action';
  unsanitizedApiName: 'run-posture-analysis';
  osdkMetadata: typeof $osdkMetadata;
}

export const runPostureAnalysis: runPostureAnalysis = {
  apiName: 'runPostureAnalysis',
  type: 'action',
  unsanitizedApiName: 'run-posture-analysis',
  osdkMetadata: $osdkMetadata,
};
