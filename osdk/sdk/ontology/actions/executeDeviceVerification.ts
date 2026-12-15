import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeDeviceVerification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    devicePlatform: {
      displayName: 'DevicePlatform';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isPassed: {
      displayName: 'IsPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    passRate: {
      displayName: 'PassRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ranAt: {
      displayName: 'RanAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    verificationScript: {
      displayName: 'VerificationScript';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Runs a device-specific verification script to confirm WebGPU rendering fidelity and simulation correctness on the target platform.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly devicePlatform: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly passRate: ActionParam.PrimitiveType<'double'>;

    readonly ranAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationScript: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs a device-specific verification script to confirm WebGPU rendering fidelity and simulation correctness on the target platform.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeDeviceVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeDeviceVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs a device-specific verification script to confirm WebGPU rendering fidelity and simulation correctness on the target platform.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} devicePlatform
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPassed]
 * @param {ActionParam.PrimitiveType<"double">} passRate
 * @param {ActionParam.PrimitiveType<"timestamp">} [ranAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationScript
 */
export interface executeDeviceVerification extends ActionDefinition<executeDeviceVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeDeviceVerification';
    description: 'Runs a device-specific verification script to confirm WebGPU rendering fidelity and simulation correctness on the target platform.';
    displayName: 'Execute Device Verification';
    modifiedEntities: {
      DeviceVerification: {
        created: true;
        modified: false;
      };
    };
    parameters: executeDeviceVerification.ParamsDefinition;
    rid: 'ri.action.execute-device-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-device-verification';

    signatures: executeDeviceVerification.Signatures;
  };
  apiName: 'executeDeviceVerification';
  type: 'action';
  unsanitizedApiName: 'execute-device-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeDeviceVerification: executeDeviceVerification = {
  apiName: 'executeDeviceVerification',
  type: 'action',
  unsanitizedApiName: 'execute-device-verification',
  osdkMetadata: $osdkMetadata,
};
