import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EvidenceArtifact } from './EvidenceArtifact.js';
import type { LoadCalculation } from './LoadCalculation.js';
import type { SimulationProfile } from './SimulationProfile.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PostureSession {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'jointAngles'
    | 'neckCompressionLoad'
    | 'sessionLabel'
    | 'totalStrainDose'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly evidenceArtifacts: EvidenceArtifact.ObjectSet;
    readonly governingProfile: $SingleLinkAccessor<SimulationProfile>;
    readonly loadCalculations: LoadCalculation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JointAngles'
     */
    readonly jointAngles: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NeckCompressionLoad'
     */
    readonly neckCompressionLoad: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionLabel'
     */
    readonly sessionLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalStrainDose'
     */
    readonly totalStrainDose: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PostureSession, PostureSession.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PostureSession.Props = keyof PostureSession.Props,
  > = $Osdk.Instance<PostureSession, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PostureSession.Props = keyof PostureSession.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PostureSession extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PostureSession';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PostureSession.ObjectSet;
    props: PostureSession.Props;
    linksType: PostureSession.Links;
    strictProps: PostureSession.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PostureSession';
    description: 'A single posture analysis session capturing joint angles and computing load distribution via forward kinematics and inverse dynamics.';
    displayName: 'Posture Session';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      evidenceArtifacts: $ObjectMetadata.Link<EvidenceArtifact, true>;
      governingProfile: $ObjectMetadata.Link<SimulationProfile, false>;
      loadCalculations: $ObjectMetadata.Link<LoadCalculation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JointAngles'
       */
      jointAngles: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NeckCompressionLoad'
       */
      neckCompressionLoad: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionLabel'
       */
      sessionLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalStrainDose'
       */
      totalStrainDose: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PostureSession';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PostureSession = {
  type: 'object',
  apiName: 'PostureSession',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PostureSession',
  },
} satisfies PostureSession & { internalDoNotUseMetadata: { rid: string } } as PostureSession;
