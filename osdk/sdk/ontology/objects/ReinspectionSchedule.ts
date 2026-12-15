import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GovernorDecision } from './GovernorDecision.js';
import type { FireHazardSurvey } from './FireHazardSurvey.js';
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

export namespace ReinspectionSchedule {
  export type PropertyKeys =
    | 'createdAt'
    | 'decisionId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isOverdue'
    | 'originalSurveyId'
    | 'scheduledDate'
    | 'scheduleId'
    | 'scheduleStatus'
    | 'surveyId'
    | 'updatedAt'
    | 'urgencyLevel'
    | 'validationDigest';

  export interface Links {
    readonly originalSurvey: $SingleLinkAccessor<FireHazardSurvey>;
    readonly triggeringDecision: $SingleLinkAccessor<GovernorDecision>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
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
     *   display name: 'IsOverdue'
     */
    readonly isOverdue: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OriginalSurveyId'
     */
    readonly originalSurveyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledDate'
     */
    readonly scheduledDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduleId'
     */
    readonly scheduleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ScheduleStatus'
     */
    readonly scheduleStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurveyId'
     */
    readonly surveyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UrgencyLevel'
     */
    readonly urgencyLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ReinspectionSchedule, ReinspectionSchedule.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReinspectionSchedule.Props = keyof ReinspectionSchedule.Props,
  > = $Osdk.Instance<ReinspectionSchedule, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReinspectionSchedule.Props = keyof ReinspectionSchedule.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ReinspectionSchedule extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ReinspectionSchedule';
  primaryKeyApiName: 'scheduleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ReinspectionSchedule.ObjectSet;
    props: ReinspectionSchedule.Props;
    linksType: ReinspectionSchedule.Links;
    strictProps: ReinspectionSchedule.StrictProps;
    requiredProps: 'scheduleId';
    apiName: 'ReinspectionSchedule';
    description: 'A scheduled follow-up inspection triggered by a hazard escalation, tracking the timeline and status of the reinspection cycle.';
    displayName: 'Reinspection Schedule';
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
      originalSurvey: $ObjectMetadata.Link<FireHazardSurvey, false>;
      triggeringDecision: $ObjectMetadata.Link<GovernorDecision, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'scheduleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsOverdue'
       */
      isOverdue: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OriginalSurveyId'
       */
      originalSurveyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledDate'
       */
      scheduledDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduleId'
       */
      scheduleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduleStatus'
       */
      scheduleStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurveyId'
       */
      surveyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UrgencyLevel'
       */
      urgencyLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ReinspectionSchedule';
    status: 'ACTIVE';
    titleProperty: 'scheduleId';
    type: 'object';
    visibility: undefined;
  };
}

export const ReinspectionSchedule = {
  type: 'object',
  apiName: 'ReinspectionSchedule',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'scheduleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ReinspectionSchedule',
  },
} satisfies ReinspectionSchedule & { internalDoNotUseMetadata: { rid: string } } as ReinspectionSchedule;
