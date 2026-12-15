import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateDiagnosticScan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    faultCodeCount: {
      displayName: 'FaultCodeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresHumanReview: {
      displayName: 'RequiresHumanReview';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scanTimestamp: {
      displayName: 'ScanTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sensorConfidence: {
      displayName: 'SensorConfidence';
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
  };

  /**
   * Robot proposes a new diagnostic scan on a vehicle; the governor evaluates whether the scan can proceed or requires human review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly faultCodeCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requiresHumanReview?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly robotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scanTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly sensorConfidence: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Robot proposes a new diagnostic scan on a vehicle; the governor evaluates whether the scan can proceed or requires human review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateDiagnosticScan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateDiagnosticScan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Robot proposes a new diagnostic scan on a vehicle; the governor evaluates whether the scan can proceed or requires human review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} faultCodeCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHumanReview]
 * @param {ActionParam.PrimitiveType<"string">} [robotId]
 * @param {ActionParam.PrimitiveType<"timestamp">} scanTimestamp
 * @param {ActionParam.PrimitiveType<"double">} sensorConfidence
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateDiagnosticScan extends ActionDefinition<initiateDiagnosticScan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateDiagnosticScan';
    description: 'Robot proposes a new diagnostic scan on a vehicle; the governor evaluates whether the scan can proceed or requires human review.';
    displayName: 'Initiate Diagnostic Scan';
    modifiedEntities: {
      DiagnosticScan: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateDiagnosticScan.ParamsDefinition;
    rid: 'ri.action.initiate-diagnostic-scan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-diagnostic-scan';

    signatures: initiateDiagnosticScan.Signatures;
  };
  apiName: 'initiateDiagnosticScan';
  type: 'action';
  unsanitizedApiName: 'initiate-diagnostic-scan';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateDiagnosticScan: initiateDiagnosticScan = {
  apiName: 'initiateDiagnosticScan',
  type: 'action',
  unsanitizedApiName: 'initiate-diagnostic-scan',
  osdkMetadata: $osdkMetadata,
};
