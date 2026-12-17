import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A single legal provision from Finnish statute catalogs governing market-entry or procurement compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    provisionCode: str(),
    chapterNumber: int(),
    sectionNumber: int(),
    summaryText: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A discrete phase in the Finnish public-sector market-entry or procurement process.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    phaseLabel: str(),
    sequenceOrder: int(),
    isMandatory: bool(),
    estimatedDurationDays: int(),
    governorRuleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Culture Catalog Entry",
  pluralDisplayName: "Culture Catalog Entrys",
  description: "A single entry in Finland's national regional-culture catalog (dishes, crafts, festivals, heritage sites).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3166Code: str(),
    category: str(),
    entryName: str(),
    summaryText: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceRegistryRecord = defineObject({
  apiName: "ComplianceRegistryRecord",
  displayName: "Compliance Registry Record",
  pluralDisplayName: "Compliance Registry Records",
  description: "A registry record tracking a market-entry actor's compliance status against Finnish statute requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorIdentifier: str(),
    registrationStatus: str(),
    taxIdVerified: bool(),
    euEstablishmentConfirmed: bool(),
    lastAuditTimestamp: ts(),
    auditScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorRule = defineObject({
  apiName: "GovernorRule",
  displayName: "Governor Rule",
  pluralDisplayName: "Governor Rules",
  description: "A rule in the market-entry-compliance governor that enforces invariants across phases, statutes, and registry records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleDescription: str(),
    severity: str(),
    isEnforced: bool(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable entry in the compliance audit ledger recording state transitions and governance decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernsPhase = defineLink({
  apiName: "governsPhase",
  one: {
    object: objGovernorRule,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "governingRules",
      displayName: "governingRules",
      pluralDisplayName: "governingRules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReferencesStatute = defineLink({
  apiName: "referencesStatute",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "referencedProvisions",
      displayName: "referencedProvisions",
      pluralDisplayName: "referencedProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "referencingPhases",
      displayName: "referencingPhases",
      pluralDisplayName: "referencingPhases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTracksCompliance = defineLink({
  apiName: "tracksCompliance",
  one: {
    object: objComplianceRegistryRecord,
    metadata: {
      apiName: "trackedProvisions",
      displayName: "trackedProvisions",
      pluralDisplayName: "trackedProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "trackingRecords",
      displayName: "trackingRecords",
      pluralDisplayName: "trackingRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLogsAudit = defineLink({
  apiName: "logsAudit",
  one: {
    object: objComplianceRegistryRecord,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "loggedRecord",
      displayName: "loggedRecord",
      pluralDisplayName: "loggedRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogsCulture = defineLink({
  apiName: "catalogsCulture",
  one: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "relatedProvisions",
      displayName: "relatedProvisions",
      pluralDisplayName: "relatedProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "catalogingEntries",
      displayName: "catalogingEntries",
      pluralDisplayName: "catalogingEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMarketEntryActor = defineCreateObjectAction({
  objectType: objComplianceRegistryRecord,
  apiName: "register-market-entry-actor",
  displayName: "Register Market-Entry Actor",
  description: "Creates a new compliance registry record for a market-entry actor and initiates tax-ID verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorIdentifier: reqStr(),
    registrationStatus: reqStr(),
    taxIdVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyTaxIdentity = defineCreateObjectAction({
  objectType: objComplianceRegistryRecord,
  apiName: "verify-tax-identity",
  displayName: "Verify Tax Identity",
  description: "Triggers verification of the actor's y-tunnus against Finnish tax authority records and updates the taxIdVerified flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorIdentifier: reqStr(),
    registrationStatus: reqStr(),
    taxIdVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGovernorRule = defineCreateObjectAction({
  objectType: objGovernorRule,
  apiName: "evaluate-governor-rule",
  displayName: "Evaluate Governor Rule",
  description: "Runs the governor rule against current registry and phase data, updating lastEvaluatedAt and isEnforced status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleDescription: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable entry to the audit ledger capturing a state transition with payload hash.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestCultureCatalogEntry = defineCreateObjectAction({
  objectType: objCultureCatalogEntry,
  apiName: "ingest-culture-catalog-entry",
  displayName: "Ingest Culture Catalog Entry",
  description: "Adds a new entry to the national culture catalog after verifying the source URL was fetched and read.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3166Code: reqStr(),
    category: reqStr(),
    entryName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transitions a market-entry workflow to the next phase, enforcing governor rules and logging the transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseCode: reqStr(),
    phaseLabel: reqStr(),
    sequenceOrder: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
