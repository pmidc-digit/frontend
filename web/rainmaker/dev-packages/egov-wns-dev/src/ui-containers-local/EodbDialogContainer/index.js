import React from "react";
import { connect } from "react-redux";
import get from "lodash/get";
import { prepareFinalObject } from "egov-ui-framework/ui-redux/screen-configuration/actions";
import { Eodb } from "../../ui-config/screens/specs/wns/EODB/index";
import { clearSearchResults } from "../../ui-config/screens/specs/wns/applyResource/functions";

const EodbDialogContainer = ({ open, onClose, ...props }) => {
  const handleClose = () => {
    if (props.dispatch) {
      props.dispatch(prepareFinalObject("eodbDialog", { open: false }));
      if (props.screenKey !== "generateBill") {
        clearSearchResults(props.state, props.dispatch);
      }
    }
  };

  return (
    <Eodb 
      open={open} 
      onClose={handleClose}
      {...props}
    />
  );
};

const mapStateToProps = (state) => {
  const dialogState = get(
    state,
    "screenConfiguration.preparedFinalObject.eodbDialog",
    { open: false }
  );
  
  return {
    open: dialogState.open || false,
    loading: dialogState.loading || false,
    error: dialogState.error || "",
    locality: dialogState.locality || "",
    billSchedulerStatuses: get(
      state,
      "screenConfiguration.preparedFinalObject.billSchedulerStatuses",
      []
    ),
    state
  };
};

export default connect(mapStateToProps)(EodbDialogContainer);
