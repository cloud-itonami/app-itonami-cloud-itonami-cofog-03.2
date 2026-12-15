import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renderGovernorDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checksFailed: {
      displayName: 'ChecksFailed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    checksPassed: {
      displayName: 'ChecksPassed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionOutcome: {
      displayName: 'DecisionOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionTimestamp: {
      displayName: 'DecisionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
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
    governorState: {
      displayName: 'GovernorState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Executes the twelve governor checks against a proposal and produces a decision outcome (approve, hold, or reject) with full check-by-check results.
   */
  export interface Params {
    readonly checksFailed: ActionParam.PrimitiveType<'integer'>;

    readonly checksPassed: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly decisionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorState?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the twelve governor checks against a proposal and produces a decision outcome (approve, hold, or reject) with full check-by-check results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renderGovernorDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renderGovernorDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes the twelve governor checks against a proposal and produces a decision outcome (approve, hold, or reject) with full check-by-check results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} checksFailed
 * @param {ActionParam.PrimitiveType<"integer">} checksPassed
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"timestamp">} [decisionTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorState]
 * @param {ActionParam.PrimitiveType<"string">} [proposalId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renderGovernorDecision extends ActionDefinition<renderGovernorDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renderGovernorDecision';
    description: 'Executes the twelve governor checks against a proposal and produces a decision outcome (approve, hold, or reject) with full check-by-check results.';
    displayName: 'Render Governor Decision';
    modifiedEntities: {
      GovernorDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: renderGovernorDecision.ParamsDefinition;
    rid: 'ri.action.render-governor-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'render-governor-decision';

    signatures: renderGovernorDecision.Signatures;
  };
  apiName: 'renderGovernorDecision';
  type: 'action';
  unsanitizedApiName: 'render-governor-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const renderGovernorDecision: renderGovernorDecision = {
  apiName: 'renderGovernorDecision',
  type: 'action',
  unsanitizedApiName: 'render-governor-decision',
  osdkMetadata: $osdkMetadata,
};
