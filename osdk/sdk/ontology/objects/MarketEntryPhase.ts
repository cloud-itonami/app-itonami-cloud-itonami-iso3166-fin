import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GovernorRule } from './GovernorRule.js';
import type { StatuteProvision } from './StatuteProvision.js';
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

export namespace MarketEntryPhase {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'estimatedDurationDays'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorRuleId'
    | 'isMandatory'
    | 'phaseCode'
    | 'phaseLabel'
    | 'sequenceOrder'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governingRules: $SingleLinkAccessor<GovernorRule>;
    readonly referencedProvisions: StatuteProvision.ObjectSet;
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
     *   display name: 'EstimatedDurationDays'
     */
    readonly estimatedDurationDays: $PropType['integer'] | undefined;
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
     *   display name: 'GovernorRuleId'
     */
    readonly governorRuleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsMandatory'
     */
    readonly isMandatory: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseCode'
     */
    readonly phaseCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseLabel'
     */
    readonly phaseLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SequenceOrder'
     */
    readonly sequenceOrder: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MarketEntryPhase, MarketEntryPhase.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryPhase.Props = keyof MarketEntryPhase.Props,
  > = $Osdk.Instance<MarketEntryPhase, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryPhase.Props = keyof MarketEntryPhase.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MarketEntryPhase extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MarketEntryPhase';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MarketEntryPhase.ObjectSet;
    props: MarketEntryPhase.Props;
    linksType: MarketEntryPhase.Links;
    strictProps: MarketEntryPhase.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MarketEntryPhase';
    description: 'A discrete phase in the Finnish public-sector market-entry or procurement process.';
    displayName: 'Market-Entry Phase';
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
      governingRules: $ObjectMetadata.Link<GovernorRule, false>;
      referencedProvisions: $ObjectMetadata.Link<StatuteProvision, true>;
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
       *   display name: 'EstimatedDurationDays'
       */
      estimatedDurationDays: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'GovernorRuleId'
       */
      governorRuleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsMandatory'
       */
      isMandatory: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseCode'
       */
      phaseCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseLabel'
       */
      phaseLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SequenceOrder'
       */
      sequenceOrder: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.MarketEntryPhase';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MarketEntryPhase = {
  type: 'object',
  apiName: 'MarketEntryPhase',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MarketEntryPhase',
  },
} satisfies MarketEntryPhase & { internalDoNotUseMetadata: { rid: string } } as MarketEntryPhase;
