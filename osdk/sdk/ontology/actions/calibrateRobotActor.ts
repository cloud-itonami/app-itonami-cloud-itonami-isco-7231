import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibrateRobotActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capabilities: {
      displayName: 'Capabilities';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCalibrationAt: {
      displayName: 'LastCalibrationAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    robotModel: {
      displayName: 'RobotModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    uptimePercent: {
      displayName: 'UptimePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers a calibration cycle for the robot actor, updating its lastCalibrationAt timestamp and resetting drift counters.
   */
  export interface Params {
    readonly capabilities: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCalibrationAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly robotModel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly uptimePercent: ActionParam.PrimitiveType<'double'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a calibration cycle for the robot actor, updating its lastCalibrationAt timestamp and resetting drift counters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibrateRobotActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibrateRobotActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a calibration cycle for the robot actor, updating its lastCalibrationAt timestamp and resetting drift counters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} capabilities
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCalibrationAt]
 * @param {ActionParam.PrimitiveType<"string">} robotModel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"double">} uptimePercent
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateRobotActor extends ActionDefinition<calibrateRobotActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateRobotActor';
    description: 'Triggers a calibration cycle for the robot actor, updating its lastCalibrationAt timestamp and resetting drift counters.';
    displayName: 'Calibrate Robot Actor';
    modifiedEntities: {
      RobotActor: {
        created: true;
        modified: false;
      };
    };
    parameters: calibrateRobotActor.ParamsDefinition;
    rid: 'ri.action.calibrate-robot-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-robot-actor';

    signatures: calibrateRobotActor.Signatures;
  };
  apiName: 'calibrateRobotActor';
  type: 'action';
  unsanitizedApiName: 'calibrate-robot-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibrateRobotActor: calibrateRobotActor = {
  apiName: 'calibrateRobotActor',
  type: 'action',
  unsanitizedApiName: 'calibrate-robot-actor',
  osdkMetadata: $osdkMetadata,
};
