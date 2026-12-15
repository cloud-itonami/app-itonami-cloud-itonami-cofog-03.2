import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitInspectionProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
      multiplicity: false;
      nullable: false;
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
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposalTimestamp: {
      displayName: 'ProposalTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    proposedOperation: {
      displayName: 'ProposedOperation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresHumanApproval: {
      displayName: 'RequiresHumanApproval';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    surveyId: {
      displayName: 'SurveyId';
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
   * Generates a propose-only InspectionProposal from the InspectionAdvisor based on survey data, computing risk score and confidence level for governor review.
   */
  export interface Params {
    readonly confidenceLevel: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly proposalTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly proposedOperation: ActionParam.PrimitiveType<'string'>;

    readonly requiresHumanApproval?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly riskScore: ActionParam.PrimitiveType<'double'>;

    readonly surveyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a propose-only InspectionProposal from the InspectionAdvisor based on survey data, computing risk score and confidence level for governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitInspectionProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitInspectionProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a propose-only InspectionProposal from the InspectionAdvisor based on survey data, computing risk score and confidence level for governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"timestamp">} [proposalTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} proposedOperation
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHumanApproval]
 * @param {ActionParam.PrimitiveType<"double">} riskScore
 * @param {ActionParam.PrimitiveType<"string">} [surveyId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitInspectionProposal extends ActionDefinition<emitInspectionProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitInspectionProposal';
    description: 'Generates a propose-only InspectionProposal from the InspectionAdvisor based on survey data, computing risk score and confidence level for governor review.';
    displayName: 'Emit Inspection Proposal';
    modifiedEntities: {
      InspectionProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: emitInspectionProposal.ParamsDefinition;
    rid: 'ri.action.emit-inspection-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-inspection-proposal';

    signatures: emitInspectionProposal.Signatures;
  };
  apiName: 'emitInspectionProposal';
  type: 'action';
  unsanitizedApiName: 'emit-inspection-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitInspectionProposal: emitInspectionProposal = {
  apiName: 'emitInspectionProposal',
  type: 'action',
  unsanitizedApiName: 'emit-inspection-proposal',
  osdkMetadata: $osdkMetadata,
};
