import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitResourcePlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    budgetAmount: {
      displayName: 'BudgetAmount';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    planName: {
      displayName: 'PlanName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    plannedEndDate: {
      displayName: 'PlannedEndDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    plannedStartDate: {
      displayName: 'PlannedStartDate';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Submits a proposed resource plan for governor review and approval before execution.
   */
  export interface Params {
    readonly budgetAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly planName: ActionParam.PrimitiveType<'string'>;

    readonly plannedEndDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly plannedStartDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a proposed resource plan for governor review and approval before execution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitResourcePlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitResourcePlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a proposed resource plan for governor review and approval before execution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [budgetAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} planName
 * @param {ActionParam.PrimitiveType<"timestamp">} plannedEndDate
 * @param {ActionParam.PrimitiveType<"timestamp">} plannedStartDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitResourcePlan extends ActionDefinition<submitResourcePlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitResourcePlan';
    description: 'Submits a proposed resource plan for governor review and approval before execution.';
    displayName: 'Submit Resource Plan';
    modifiedEntities: {
      ResourcePlan: {
        created: true;
        modified: false;
      };
    };
    parameters: submitResourcePlan.ParamsDefinition;
    rid: 'ri.action.submit-resource-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-resource-plan';

    signatures: submitResourcePlan.Signatures;
  };
  apiName: 'submitResourcePlan';
  type: 'action';
  unsanitizedApiName: 'submit-resource-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitResourcePlan: submitResourcePlan = {
  apiName: 'submitResourcePlan',
  type: 'action',
  unsanitizedApiName: 'submit-resource-plan',
  osdkMetadata: $osdkMetadata,
};
