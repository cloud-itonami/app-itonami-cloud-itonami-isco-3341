import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateShiftBoard {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coverageScore: {
      displayName: 'CoverageScore';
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shiftDate: {
      displayName: 'ShiftDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shiftEnd: {
      displayName: 'ShiftEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shiftStart: {
      displayName: 'ShiftStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    staffId: {
      displayName: 'StaffId';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates or modifies a shift board entry, recalculating coverage scores for the affected shift slots.
   */
  export interface Params {
    readonly coverageScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shiftDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly shiftEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shiftStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly staffId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or modifies a shift board entry, recalculating coverage scores for the affected shift slots.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateShiftBoard.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateShiftBoard.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or modifies a shift board entry, recalculating coverage scores for the affected shift slots.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [coverageScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [shiftEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftStart
 * @param {ActionParam.PrimitiveType<"string">} staffId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateShiftBoard extends ActionDefinition<updateShiftBoard.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateShiftBoard';
    description: 'Creates or modifies a shift board entry, recalculating coverage scores for the affected shift slots.';
    displayName: 'Update Shift Board';
    modifiedEntities: {
      ShiftBoardEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: updateShiftBoard.ParamsDefinition;
    rid: 'ri.action.update-shift-board';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-shift-board';

    signatures: updateShiftBoard.Signatures;
  };
  apiName: 'updateShiftBoard';
  type: 'action';
  unsanitizedApiName: 'update-shift-board';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateShiftBoard: updateShiftBoard = {
  apiName: 'updateShiftBoard',
  type: 'action',
  unsanitizedApiName: 'update-shift-board',
  osdkMetadata: $osdkMetadata,
};
