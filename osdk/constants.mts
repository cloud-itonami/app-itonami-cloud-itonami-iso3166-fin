export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-fin" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iso3166finmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Fin" as const;
export const ONTOLOGY_DISPLAY_NAME = "Finland Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Finland's public-sector market-entry, statute compliance, and regional-culture catalog governance under ISO 3166 code FIN." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/iso3166-fin-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatuteProvision": "entityId",
  "MarketEntryPhase": "entityId",
  "CultureCatalogEntry": "entityId",
  "ComplianceRegistryRecord": "entityId",
  "GovernorRule": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-actor": {
    "objectType": "ComplianceRegistryRecord",
    "primaryKey": "entityId"
  },
  "verify-tax-identity": {
    "objectType": "ComplianceRegistryRecord",
    "primaryKey": "entityId"
  },
  "evaluate-governor-rule": {
    "objectType": "GovernorRule",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "ingest-culture-catalog-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
