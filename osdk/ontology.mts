import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7231 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVehicleRecord = defineObject({
  apiName: "VehicleRecord",
  displayName: "Vehicle Record",
  pluralDisplayName: "Vehicle Records",
  description: "A vehicle brought into the shop for diagnosis or repair, tracked across service visits.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vin: str(),
    make: str(),
    model: str(),
    year: int(),
    odometerKm: dbl(),
    lastServiceAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiagnosticScan = defineObject({
  apiName: "DiagnosticScan",
  displayName: "Diagnostic Scan",
  pluralDisplayName: "Diagnostic Scans",
  description: "A robot-performed vehicle scan capturing fault codes, sensor data, and component health.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scanTimestamp: ts(),
    faultCodeCount: int(),
    sensorConfidence: dbl(),
    requiresHumanReview: bool(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairWorkOrder = defineObject({
  apiName: "RepairWorkOrder",
  displayName: "Repair Work Order",
  pluralDisplayName: "Repair Work Orders",
  description: "A work order describing the repair tasks to be performed on a vehicle, gated by the Auto Repair Governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    status: str(),
    estimatedHours: dbl(),
    governorDecision: str(),
    governorTimestamp: ts(),
    humanSignOff: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAutoRepairGovernor = defineObject({
  apiName: "AutoRepairGovernor",
  displayName: "Auto Repair Governor",
  pluralDisplayName: "Auto Repair Governors",
  description: "The independent governance actor that gates robot-proposed actions, enforcing safety and policy rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyVersion: str(),
    maxConcurrentActions: int(),
    safetyCriticalThreshold: dbl(),
    lastAuditAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceRecord = defineObject({
  apiName: "ServiceRecord",
  displayName: "Service Record",
  pluralDisplayName: "Service Records",
  description: "A completed service record capturing what was done, parts used, and labor performed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    completedAt: ts(),
    totalCost: dbl(),
    partsUsedCount: int(),
    robotAssisted: bool(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotActor = defineObject({
  apiName: "RobotActor",
  displayName: "Robot Actor",
  pluralDisplayName: "Robot Actors",
  description: "The diagnostic and lift-assist robot that proposes physical actions under governor gating.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotModel: str(),
    capabilities: str(),
    uptimePercent: dbl(),
    lastCalibrationAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVehicleHasDiagnosticScans = defineLink({
  apiName: "vehicleHasDiagnosticScans",
  one: {
    object: objVehicleRecord,
    metadata: {
      apiName: "vehicleRecord",
      displayName: "vehicleRecord",
      pluralDisplayName: "vehicleRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiagnosticScan,
    metadata: {
      apiName: "diagnosticScans",
      displayName: "diagnosticScans",
      pluralDisplayName: "diagnosticScans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDiagnosticScanTriggersWorkOrder = defineLink({
  apiName: "diagnosticScanTriggersWorkOrder",
  one: {
    object: objDiagnosticScan,
    metadata: {
      apiName: "diagnosticScan",
      displayName: "diagnosticScan",
      pluralDisplayName: "diagnosticScan",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairWorkOrder,
    metadata: {
      apiName: "repairWorkOrders",
      displayName: "repairWorkOrders",
      pluralDisplayName: "repairWorkOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepairWorkOrderCompletesServiceRecord = defineLink({
  apiName: "repairWorkOrderCompletesServiceRecord",
  one: {
    object: objRepairWorkOrder,
    metadata: {
      apiName: "repairWorkOrder",
      displayName: "repairWorkOrder",
      pluralDisplayName: "repairWorkOrder",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceRecord,
    metadata: {
      apiName: "serviceRecords",
      displayName: "serviceRecords",
      pluralDisplayName: "serviceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAutoRepairGovernorGatesWorkOrder = defineLink({
  apiName: "autoRepairGovernorGatesWorkOrder",
  one: {
    object: objAutoRepairGovernor,
    metadata: {
      apiName: "autoRepairGovernor",
      displayName: "autoRepairGovernor",
      pluralDisplayName: "autoRepairGovernor",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairWorkOrder,
    metadata: {
      apiName: "gatedWorkOrders",
      displayName: "gatedWorkOrders",
      pluralDisplayName: "gatedWorkOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotActorPerformsScan = defineLink({
  apiName: "robotActorPerformsScan",
  one: {
    object: objRobotActor,
    metadata: {
      apiName: "robotActor",
      displayName: "robotActor",
      pluralDisplayName: "robotActor",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiagnosticScan,
    metadata: {
      apiName: "performedScans",
      displayName: "performedScans",
      pluralDisplayName: "performedScans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateDiagnosticScan = defineCreateObjectAction({
  objectType: objDiagnosticScan,
  apiName: "initiate-diagnostic-scan",
  displayName: "Initiate Diagnostic Scan",
  description: "Robot proposes a new diagnostic scan on a vehicle; the governor evaluates whether the scan can proceed or requires human review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scanTimestamp: reqTs(),
    faultCodeCount: reqInt(),
    sensorConfidence: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objRepairWorkOrder,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "A human operator approves a governor-gated work order, allowing safety-critical robot actions to proceed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    status: reqStr(),
    estimatedHours: reqDbl(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteServiceRecord = defineCreateObjectAction({
  objectType: objServiceRecord,
  apiName: "complete-service-record",
  displayName: "Complete Service Record",
  description: "Finalizes a service record after all work orders are completed and parts are logged.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    completedAt: reqTs(),
    totalCost: reqDbl(),
    partsUsedCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateRobotActor = defineCreateObjectAction({
  objectType: objRobotActor,
  apiName: "calibrate-robot-actor",
  displayName: "Calibrate Robot Actor",
  description: "Triggers a calibration cycle for the robot actor, updating its lastCalibrationAt timestamp and resetting drift counters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotModel: reqStr(),
    capabilities: reqStr(),
    uptimePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicy = defineCreateObjectAction({
  objectType: objAutoRepairGovernor,
  apiName: "update-governor-policy",
  displayName: "Update Governor Policy",
  description: "Applies a new policy version to the Auto Repair Governor, updating thresholds and concurrent action limits.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyVersion: reqStr(),
    maxConcurrentActions: reqInt(),
    safetyCriticalThreshold: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
