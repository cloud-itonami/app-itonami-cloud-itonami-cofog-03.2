import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InspectionProposal } from './InspectionProposal.js';
import type { ReinspectionSchedule } from './ReinspectionSchedule.js';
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

export namespace FireHazardSurvey {
  export type PropertyKeys =
    | 'buildingAddress'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'robotId'
    | 'smokeDensityIndex'
    | 'surveyId'
    | 'surveyTimestamp'
    | 'thermalPeakCelsius'
    | 'updatedAt'
    | 'validationDigest'
    | 'vegetationDensityScore';

  export interface Links {
    readonly proposals: InspectionProposal.ObjectSet;
    readonly reinspectionSchedules: ReinspectionSchedule.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BuildingAddress'
     */
    readonly buildingAddress: $PropType['string'] | undefined;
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
     *   display name: 'RobotId'
     */
    readonly robotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SmokeDensityIndex'
     */
    readonly smokeDensityIndex: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurveyId'
     */
    readonly surveyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SurveyTimestamp'
     */
    readonly surveyTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ThermalPeakCelsius'
     */
    readonly thermalPeakCelsius: $PropType['double'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VegetationDensityScore'
     */
    readonly vegetationDensityScore: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FireHazardSurvey, FireHazardSurvey.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FireHazardSurvey.Props = keyof FireHazardSurvey.Props,
  > = $Osdk.Instance<FireHazardSurvey, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FireHazardSurvey.Props = keyof FireHazardSurvey.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FireHazardSurvey extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FireHazardSurvey';
  primaryKeyApiName: 'surveyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FireHazardSurvey.ObjectSet;
    props: FireHazardSurvey.Props;
    linksType: FireHazardSurvey.Links;
    strictProps: FireHazardSurvey.StrictProps;
    requiredProps: 'surveyId';
    apiName: 'FireHazardSurvey';
    description: 'A single on-site fire-hazard survey record produced by the inspection robot, capturing thermal, smoke, and vegetation-density measurements at a building or parcel.';
    displayName: 'Fire Hazard Survey';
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
      proposals: $ObjectMetadata.Link<InspectionProposal, true>;
      reinspectionSchedules: $ObjectMetadata.Link<ReinspectionSchedule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'surveyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BuildingAddress'
       */
      buildingAddress: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'RobotId'
       */
      robotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SmokeDensityIndex'
       */
      smokeDensityIndex: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurveyId'
       */
      surveyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurveyTimestamp'
       */
      surveyTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThermalPeakCelsius'
       */
      thermalPeakCelsius: $PropertyDef<'double', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VegetationDensityScore'
       */
      vegetationDensityScore: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.FireHazardSurvey';
    status: 'ACTIVE';
    titleProperty: 'surveyId';
    type: 'object';
    visibility: undefined;
  };
}

export const FireHazardSurvey = {
  type: 'object',
  apiName: 'FireHazardSurvey',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'surveyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FireHazardSurvey',
  },
} satisfies FireHazardSurvey & { internalDoNotUseMetadata: { rid: string } } as FireHazardSurvey;
