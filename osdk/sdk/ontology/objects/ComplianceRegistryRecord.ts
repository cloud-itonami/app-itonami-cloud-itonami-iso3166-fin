import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StatuteProvision } from './StatuteProvision.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace ComplianceRegistryRecord {
  export type PropertyKeys =
    | 'actorIdentifier'
    | 'auditScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'euEstablishmentConfirmed'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastAuditTimestamp'
    | 'registrationStatus'
    | 'taxIdVerified'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditEntries: AuditLedgerEntry.ObjectSet;
    readonly trackedProvisions: StatuteProvision.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorIdentifier'
     */
    readonly actorIdentifier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuditScore'
     */
    readonly auditScore: $PropType['double'] | undefined;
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
     *   display name: 'EuEstablishmentConfirmed'
     */
    readonly euEstablishmentConfirmed: $PropType['boolean'] | undefined;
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
     *   display name: 'LastAuditTimestamp'
     */
    readonly lastAuditTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationStatus'
     */
    readonly registrationStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaxIdVerified'
     */
    readonly taxIdVerified: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ComplianceRegistryRecord, ComplianceRegistryRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceRegistryRecord.Props = keyof ComplianceRegistryRecord.Props,
  > = $Osdk.Instance<ComplianceRegistryRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceRegistryRecord.Props = keyof ComplianceRegistryRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ComplianceRegistryRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ComplianceRegistryRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ComplianceRegistryRecord.ObjectSet;
    props: ComplianceRegistryRecord.Props;
    linksType: ComplianceRegistryRecord.Links;
    strictProps: ComplianceRegistryRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ComplianceRegistryRecord';
    description: "A registry record tracking a market-entry actor's compliance status against Finnish statute requirements.";
    displayName: 'Compliance Registry Record';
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
      auditEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      trackedProvisions: $ObjectMetadata.Link<StatuteProvision, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorIdentifier'
       */
      actorIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditScore'
       */
      auditScore: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'EuEstablishmentConfirmed'
       */
      euEstablishmentConfirmed: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'LastAuditTimestamp'
       */
      lastAuditTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationStatus'
       */
      registrationStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaxIdVerified'
       */
      taxIdVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.ComplianceRegistryRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ComplianceRegistryRecord = {
  type: 'object',
  apiName: 'ComplianceRegistryRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ComplianceRegistryRecord',
  },
} satisfies ComplianceRegistryRecord & { internalDoNotUseMetadata: { rid: string } } as ComplianceRegistryRecord;
