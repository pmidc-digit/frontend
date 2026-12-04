import React from "react";
import { connect } from "react-redux";
import get from "lodash/get";
import Grid from "@material-ui/core/Grid";
import LabelContainer from "egov-ui-framework/ui-containers/LabelContainer";

const formatAddress = address => {
    if (!address || typeof address !== "object") {
        return "NA";
    }

    const locality = get(address, "locality.name", get(address, "locality"));
    const parts = [
        address.doorNo,
        address.buildingName,
        address.street,
        locality,
        address.city,
        address.pincode
    ].filter(value => (typeof value === "string" || typeof value === "number") && value && value !== "NA");

    return parts.length ? parts.join(", ") : "NA";
};

const Detail = ({ label, labelKey, value, fullWidth }) => (
    <Grid item xs={12} sm={6} md={fullWidth ? 12 : 3} style={{ paddingTop: 20 }}>
        <div style={fullWidth ? { paddingTop: 12 } : {}}>
            <LabelContainer
                labelName={label}
                labelKey={labelKey}
                style={{
                    color: "#374151",
                    display: "block",
                    fontSize: 14,
                    fontWeight: 600,
                    marginBottom: 6
                }}
            />
            <div style={{
                //borderBottom: fullWidth ? "none" : "1px solid #d1d5db",
                minHeight: 28,
                paddingBottom: fullWidth ? 0 : 8
            }}>
                <LabelContainer
                    labelName={value || "NA"}
                    style={{ color: "#111827", display: "block", fontSize: 16, wordBreak: "break-word" }}
                />
            </div>
        </div>
    </Grid>
);

const ConnectionOwnerDetailsContainer = ({ ownerName, mobileNumber, oldConnectionNo, connectionNo, address }) => (
    <Grid container spacing={3}>
        <Detail label="Owner Name" labelKey="WS_MYCONNECTIONS_OWNER_NAME" value={ownerName} />
        <Detail label="Mobile No." labelKey="WS_OWN_DETAIL_MOBILE_NO_LABEL" value={mobileNumber} />
        <Detail label="Old Connection Number" labelKey="WS_OLD_CONSUMER_NO" value={oldConnectionNo} />
        <Detail label="Connection Number" labelKey="WS_MYCONNECTIONS_CONSUMER_NO" value={connectionNo} />
        <Detail label="Address" labelKey="WS_MYCONNECTION_ADDRESS" value={address} fullWidth />
    </Grid>
);

const mapStateToProps = state => {
    const connection = get(state, "screenConfiguration.preparedFinalObject.connectionOwnerDetails", {});
    const propertyOwners = get(connection, "property.owners", []);
    const owners = Array.isArray(propertyOwners)
        ? propertyOwners.filter(owner => owner.status === "ACTIVE")
        : [];
    const bill = get(state, "screenConfiguration.preparedFinalObject.ReceiptTemp[0].Bill[0]", {});
    const ownerName = owners.map(owner => owner.name).filter(Boolean).join(", ") || get(bill, "payerName");
    const mobileNumber = owners.map(owner => owner.mobileNumber).filter(Boolean).join(", ") || get(bill, "mobileNumber");

    return {
        ownerName,
        mobileNumber,
        oldConnectionNo: get(connection, "oldConnectionNo"),
        connectionNo: get(connection, "connectionNo"),
        address: formatAddress(get(connection, "property.address"))
    };
};

export default connect(mapStateToProps)(ConnectionOwnerDetailsContainer);