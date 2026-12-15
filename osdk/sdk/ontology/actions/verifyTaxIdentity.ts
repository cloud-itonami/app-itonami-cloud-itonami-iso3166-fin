import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyTaxIdentity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorIdentifier: {
      displayName: 'ActorIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditScore: {
      displayName: 'AuditScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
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
    euEstablishmentConfirmed: {
      displayName: 'EuEstablishmentConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    lastAuditTimestamp: {
      displayName: 'LastAuditTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    registrationStatus: {
      displayName: 'RegistrationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxIdVerified: {
      displayName: 'TaxIdVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Triggers verification of the actor's y-tunnus against Finnish tax authority records and updates the taxIdVerified flag.
   */
  export interface Params {
    readonly actorIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly auditScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly euEstablishmentConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastAuditTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly registrationStatus: ActionParam.PrimitiveType<'string'>;

    readonly taxIdVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers verification of the actor's y-tunnus against Finnish tax authority records and updates the taxIdVerified flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyTaxIdentity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyTaxIdentity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers verification of the actor's y-tunnus against Finnish tax authority records and updates the taxIdVerified flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorIdentifier
 * @param {ActionParam.PrimitiveType<"double">} [auditScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [euEstablishmentConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAuditTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} registrationStatus
 * @param {ActionParam.PrimitiveType<"boolean">} taxIdVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyTaxIdentity extends ActionDefinition<verifyTaxIdentity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyTaxIdentity';
    description: "Triggers verification of the actor's y-tunnus against Finnish tax authority records and updates the taxIdVerified flag.";
    displayName: 'Verify Tax Identity';
    modifiedEntities: {
      ComplianceRegistryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyTaxIdentity.ParamsDefinition;
    rid: 'ri.action.verify-tax-identity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-tax-identity';

    signatures: verifyTaxIdentity.Signatures;
  };
  apiName: 'verifyTaxIdentity';
  type: 'action';
  unsanitizedApiName: 'verify-tax-identity';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyTaxIdentity: verifyTaxIdentity = {
  apiName: 'verifyTaxIdentity',
  type: 'action',
  unsanitizedApiName: 'verify-tax-identity',
  osdkMetadata: $osdkMetadata,
};
