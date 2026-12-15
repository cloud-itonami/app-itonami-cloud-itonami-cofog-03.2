import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logInspectionRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildingAddress: {
      displayName: 'BuildingAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    smokeDensityIndex: {
      displayName: 'SmokeDensityIndex';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    surveyId: {
      displayName: 'SurveyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surveyTimestamp: {
      displayName: 'SurveyTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    thermalPeakCelsius: {
      displayName: 'ThermalPeakCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    vegetationDensityScore: {
      displayName: 'VegetationDensityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Creates a new FireHazardSurvey record from robot sensor telemetry, capturing thermal, smoke, and vegetation-density measurements for a building or parcel.
   */
  export interface Params {
    readonly buildingAddress: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly robotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly smokeDensityIndex: ActionParam.PrimitiveType<'double'>;

    readonly surveyId: ActionParam.PrimitiveType<'string'>;

    readonly surveyTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly thermalPeakCelsius: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vegetationDensityScore?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new FireHazardSurvey record from robot sensor telemetry, capturing thermal, smoke, and vegetation-density measurements for a building or parcel.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logInspectionRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logInspectionRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new FireHazardSurvey record from robot sensor telemetry, capturing thermal, smoke, and vegetation-density measurements for a building or parcel.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildingAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [robotId]
 * @param {ActionParam.PrimitiveType<"double">} smokeDensityIndex
 * @param {ActionParam.PrimitiveType<"string">} surveyId
 * @param {ActionParam.PrimitiveType<"timestamp">} [surveyTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} thermalPeakCelsius
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [vegetationDensityScore]
 */
export interface logInspectionRecord extends ActionDefinition<logInspectionRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logInspectionRecord';
    description: 'Creates a new FireHazardSurvey record from robot sensor telemetry, capturing thermal, smoke, and vegetation-density measurements for a building or parcel.';
    displayName: 'Log Inspection Record';
    modifiedEntities: {
      FireHazardSurvey: {
        created: true;
        modified: false;
      };
    };
    parameters: logInspectionRecord.ParamsDefinition;
    rid: 'ri.action.log-inspection-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-inspection-record';

    signatures: logInspectionRecord.Signatures;
  };
  apiName: 'logInspectionRecord';
  type: 'action';
  unsanitizedApiName: 'log-inspection-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logInspectionRecord: logInspectionRecord = {
  apiName: 'logInspectionRecord',
  type: 'action',
  unsanitizedApiName: 'log-inspection-record',
  osdkMetadata: $osdkMetadata,
};
