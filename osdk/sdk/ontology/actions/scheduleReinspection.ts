import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleReinspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isOverdue: {
      displayName: 'IsOverdue';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    originalSurveyId: {
      displayName: 'OriginalSurveyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduleStatus: {
      displayName: 'ScheduleStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    urgencyLevel: {
      displayName: 'UrgencyLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a ReinspectionSchedule linked to an original survey and triggering decision, setting the planned date and urgency level for follow-up inspection.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOverdue?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly originalSurveyId: ActionParam.PrimitiveType<'string'>;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduleId: ActionParam.PrimitiveType<'string'>;

    readonly scheduleStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly surveyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urgencyLevel: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a ReinspectionSchedule linked to an original survey and triggering decision, setting the planned date and urgency level for follow-up inspection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleReinspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleReinspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a ReinspectionSchedule linked to an original survey and triggering decision, setting the planned date and urgency level for follow-up inspection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOverdue]
 * @param {ActionParam.PrimitiveType<"string">} originalSurveyId
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"string">} scheduleId
 * @param {ActionParam.PrimitiveType<"string">} [scheduleStatus]
 * @param {ActionParam.PrimitiveType<"string">} [surveyId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} urgencyLevel
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleReinspection extends ActionDefinition<scheduleReinspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleReinspection';
    description: 'Creates a ReinspectionSchedule linked to an original survey and triggering decision, setting the planned date and urgency level for follow-up inspection.';
    displayName: 'Schedule Reinspection';
    modifiedEntities: {
      ReinspectionSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleReinspection.ParamsDefinition;
    rid: 'ri.action.schedule-reinspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-reinspection';

    signatures: scheduleReinspection.Signatures;
  };
  apiName: 'scheduleReinspection';
  type: 'action';
  unsanitizedApiName: 'schedule-reinspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleReinspection: scheduleReinspection = {
  apiName: 'scheduleReinspection',
  type: 'action',
  unsanitizedApiName: 'schedule-reinspection',
  osdkMetadata: $osdkMetadata,
};
