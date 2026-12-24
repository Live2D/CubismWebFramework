/**
 * Copyright(c) Live2D Inc. All rights reserved.
 *
 * Use of this source code is governed by the Live2D Open Software license
 * that can be found at https://www.live2d.com/eula/live2d-open-software-license-agreement_en.html.
 */

import { CubismLogError } from './utils/cubismdebug';
import { CubismJson, Value } from './utils/cubismjson';

// JSON keys
const Version = 'Version';
const Parameters = 'Parameters';
const ParameterGroups = 'ParameterGroups';
const Parts = 'Parts';
const CombinedParameters = 'CombinedParameters';
const Id = 'Id';
const GroupId = 'GroupId';
const Name = 'Name';

/**
 * Handles the Display Information File.
 */
export class CubismCdiJson {
  /**
   * Constructor<br>
   * Loads the Display Information File.
   *
   * @param buffer Buffer that Display Settings File is loaded from.
   * @param size Number of bytes in buffer
   */
  public constructor(buffer: ArrayBuffer, size: number) {
    this._json = CubismJson.create(buffer, size);

    if (!this._json) {
      CubismLogError('Invalid Json document.');
    }
  }

  /**
   * Destructor
   */
  public release(): void {
    CubismJson.delete(this._json);
    this._json = null;
  }

  // パラメータについて

  /**
   * Returns the number of parameters.
   *
   * @return Number of parameters
   */
  public getParametersCount(): number {
    if (!this.isExistParameters()) {
      return 0;
    }

    return this._json.getRoot().getValueByString(Parameters).getSize();
  }

  /**
   * Returns the ID of the parameter.
   *
   * @param index Index to the desired parameter
   *
   * @return ID of the parameter
   */
  public getParametersId(index: number): string {
    return this._json
      .getRoot()
      .getValueByString(Parameters)
      .getValueByIndex(index)
      .getValueByString(Id)
      .getRawString();
  }

  /**
   * Returns the ID of the parameter group that the parameter belongs to.
   *
   * @param index Index to the desired parameter
   *
   * @return ID of the parameter group
   */
  public getParametersGroupId(index: number): string {
    return this._json
      .getRoot()
      .getValueByString(Parameters)
      .getValueByIndex(index)
      .getValueByString(GroupId)
      .getRawString();
  }

  /**
   * Returns the name of the parameter.
   *
   * @param index Index to the desired parameter
   *
   * @return name of parameter
   */
  public getParametersName(index: number): string {
    return this._json
      .getRoot()
      .getValueByString(Parameters)
      .getValueByIndex(index)
      .getValueByString(Name)
      .getRawString();
  }

  // パラメータグループについて

  /**
   * Returns the number of parameter groups.
   *
   * @return Number of parameter groups
   */
  public getParameterGroupsCount(): number {
    if (!this.isExistParameterGroups()) {
      return 0;
    }

    return this._json.getRoot().getValueByString(ParameterGroups).getSize();
  }

  /**
   * Returns the ID of the parameter group.
   *
   * @param index Index to the desired parameter group
   *
   * @return ID of parameter group
   */
  public getParameterGroupsId(index: number): string {
    return this._json
      .getRoot()
      .getValueByString(ParameterGroups)
      .getValueByIndex(index)
      .getValueByString(Id)
      .getRawString();
  }

  /**
   * Returns the ID of the parameter group that the parameter group belongs to.
   *
   * @param index Index to the desired parameter group
   *
   * @return ID of the parameter group
   */
  public getParameterGroupsGroupId(index: number): string {
    return this._json
      .getRoot()
      .getValueByString(ParameterGroups)
      .getValueByIndex(index)
      .getValueByString(GroupId)
      .getRawString();
  }

  /**
   * Returns the name of the parameter group.
   *
   * @param index Index to the desired parameter group
   *
   * @return Name of the parameter group
   */
  public getParameterGroupsName(index: number): string {
    return this._json
      .getRoot()
      .getValueByString(ParameterGroups)
      .getValueByIndex(index)
      .getValueByString(Name)
      .getRawString();
  }

  // パーツについて

  /**
   * Returns the number of parts.
   *
   * @return Number of parts
   */
  public getPartsCount(): number {
    if (!this.isExistParts()) {
      return 0;
    }

    return this._json.getRoot().getValueByString(Parts).getSize();
  }

  /**
   * Returns the ID of the part.
   *
   * @param index Index to the desired part
   *
   * @return ID of the part
   */
  public getPartsId(index: number): string {
    return this._json
      .getRoot()
      .getValueByString(Parts)
      .getValueByIndex(index)
      .getValueByString(Id)
      .getRawString();
  }

  /**
   * Returns the name of the part.
   *
   * @param index Index to the desired part
   *
   * @return name of the part
   */
  public getPartsName(index: number): string {
    return this._json
      .getRoot()
      .getValueByString(Parts)
      .getValueByIndex(index)
      .getValueByString(Name)
      .getRawString();
  }

  // 結合パラメータについて

  /**
   * Returns the number of combined parameters.
   *
   * @return Number of combined parameters
   */
  public getCombinedParametersCount(): number {
    if (!this.isExistCombinedParameters()) {
      return 0;
    }

    return this._json.getRoot().getValueByString(CombinedParameters).getSize();
  }

  /**
   * Returns the pair list of the combined parameters.
   *
   * @param index Index to the desired combined parameter
   *
   * @return Pair list of the combined parameter
   */
  public getCombinedParameters(index: number): Array<Value> {
    return this._json
      .getRoot()
      .getValueByString(CombinedParameters)
      .getValueByIndex(index)
      .getVector();
  }

  // キーが存在するかどうかのチェック

  /**
   * Returns whether the parameters exist in the Display Information File.
   *
   * @return true if parameters exists; otherwise false.
   */
  private isExistParameters(): boolean {
    const node: Value = this._json.getRoot().getValueByString(Parameters);
    return !node.isNull() && !node.isError();
  }

  /**
   * Returns whether parameter groups exist in the Display Information File.
   *
   * @return true if parameters on parameter groups exist; otherwise false.
   */
  private isExistParameterGroups(): boolean {
    const node: Value = this._json.getRoot().getValueByString(ParameterGroups);
    return !node.isNull() && !node.isError();
  }

  /**
   * Returns whether the parts exist in the Display Information File.
   *
   * @return true if parts exist; otherwise false.
   */
  private isExistParts(): boolean {
    const node: Value = this._json.getRoot().getValueByString(Parts);
    return !node.isNull() && !node.isError();
  }

  /**
   * Returns whether the combined parameters exist in the Display Information File.
   *
   * @return true if combined parameters exist; otherwise false.
   */
  private isExistCombinedParameters(): boolean {
    const node: Value = this._json
      .getRoot()
      .getValueByString(CombinedParameters);
    return !node.isNull() && !node.isError();
  }

  private _json: CubismJson; // Instance of CubismJson
}

// Namespace definition for compatibility.
import * as $ from './cubismcdijson';
// eslint-disable-next-line @typescript-eslint/no-namespace
export namespace Live2DCubismFramework {
  export const CubismCdiJson = $.CubismCdiJson;
  export type CubismCdiJson = $.CubismCdiJson;
}
