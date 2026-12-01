import { addComponentJsonpath } from "../../../ui-utils/commons";
import * as screenActionTypes from "../actionTypes";
import set from "lodash/set";

const addJsonPath = store => next => action => {
  const { type } = action;
  if (type === screenActionTypes.INIT_SCREEN) {
    const components = action.screenConfig && action.screenConfig.components;
    if (components) {
      addComponentJsonpath(components);
    } else {
      console.error(
        `[addJsonPath] INIT_SCREEN action for "${action.screenKey}" is missing screenConfig.components`
      );
    }
    next(action);
  } else {
    next(action);
  }
};

export default addJsonPath;
