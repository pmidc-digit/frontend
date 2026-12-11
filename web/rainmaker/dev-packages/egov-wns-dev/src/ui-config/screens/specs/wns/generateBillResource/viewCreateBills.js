import {
  getCommonCard,
  getCommonTitle,
  getCommonContainer,
  getLabelWithValue,
  getLabel
} from "egov-ui-framework/ui-config/screens/specs/utils";
import { fetchBillSchedulerStatuses } from "./functions";

import "./index.css";

export const resData = () => {
  const responseFields = {
    transactionType: getLabelWithValue({ label: "Transaction Type" }, { jsonPath: "createBillResponse[0].transactionType", callBack: "" }),
    locality: getLabelWithValue({ label: "Locality / Group" }, { jsonPath: "createBillResponse[0].locality", callBack: "" }),
    billingcycleStartdate: getLabelWithValue({ label: "Billing Startdate" }, { jsonPath: "createBillResponse[0].billingcycleStartdate", callBack: "" }),
    billingcycleEnddate: getLabelWithValue({ label: "Billing Enddate" }, { jsonPath: "createBillResponse[0].billingcycleEnddate", callBack: "" }),
    status: getLabelWithValue({ label: "Status" }, { jsonPath: "createBillResponse[0].status", callBack: "" }),
    tenantId: getLabelWithValue({ label: "TenantId" }, { jsonPath: "createBillResponse[0].tenantId", callBack: "" }),
    service: getLabelWithValue({ label: "Connection Type" }, { jsonPath: "createBillResponse[0].service", callBack: "" }),
    billGenerationDate: getLabelWithValue({ label: "Bill Generation Date" }, { jsonPath: "createBillResponse[0].billGenerationDate", callBack: "" })
  };

  responseFields.viewButton = {
    componentPath: "Button",
    gridDefination: { xs: 12, sm: 12 },
    props: {
      variant: "outlined",
      color: "primary",
      style: {
        float: "right"
      }
    },
    children: {
      buttonLabel: getLabel({ label: "View Generate Bill Details" })
    },
    onClickDefination: {
      action: "condition",
      callBack: fetchBillSchedulerStatuses
    }
  };

  return getCommonContainer(responseFields);
};

export const viewCreateBill = getCommonCard({

  subHeader: getCommonTitle({
    label: "Generate Bill Response"
  },
    {
      style: {
        marginBottom: 8
      }
    }
  ),

  billResponse: resData(),



});



