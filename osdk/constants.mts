export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1311" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-131-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.farmforestryproductionmanagement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1311" as const;
export const ONTOLOGY_DISPLAY_NAME = "Farm & Forestry Production Management" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 1311 (Agricultural and Forestry Production Managers): models fields, harvest records, resource plans, and governor-gated actions for a robot-driven farm/forestry operation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/farm-forestry-production-management-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionField": "entityId",
  "HarvestRecord": "entityId",
  "ResourcePlan": "entityId",
  "AnomalyReport": "entityId",
  "GovernorDecision": "entityId",
  "SupplyOrder": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-harvest-yield": {
    "objectType": "HarvestRecord",
    "primaryKey": "entityId"
  },
  "submit-resource-plan": {
    "objectType": "ResourcePlan",
    "primaryKey": "entityId"
  },
  "escalate-anomaly": {
    "objectType": "AnomalyReport",
    "primaryKey": "entityId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
