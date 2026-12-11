import React from "react";
import { Dialog } from "components";

const formatTimestamp = (timestamp, includeTime = false) => {
  if (timestamp === null || timestamp === undefined || timestamp === "") {
    return "-";
  }

  const date = new Date(Number(timestamp));
  if (isNaN(date.getTime())) {
    return "-";
  }

  return includeTime ? date.toLocaleString() : date.toLocaleDateString();
};

const columns = [
  // { key: "id", label: "Scheduler ID" },
  // { key: "tenantId", label: "Tenant ID" },
  { key: "locality", label: "Locality" },
  // { key: "group", label: "Group" },
  { key: "transactionType", label: "Transaction Type" },
  { key: "status", label: "Status" },
  { key: "billingcycleStartdate", label: "Billing Start Date", format: value => formatTimestamp(value) },
  { key: "billingcycleEnddate", label: "Billing End Date", format: value => formatTimestamp(value) },
  { key: "totalConnections", label: "Total Connections" },
  { key: "successCount", label: "Success Count" },
  { key: "failureCount", label: "Failure Count" },
  { key: "initiatedCount", label: "Initiated Count" },
  { key: "lastConnectionUpdatedTime", label: "Last Updated", format: value => formatTimestamp(value, true) }
];

export const Eodb = ({ open, onClose, loading, error, locality, billSchedulerStatuses = [] }) => {
  const handleClose = () => {
    onClose();
  };

  return (
    <Dialog
      open={open}
      handleClose={onClose}
      contentStyle={{ width: "94vw", maxWidth: "1320px" }}
      bodyStyle={{ padding: "24px", backgroundColor: "#fff" }}
    >
      <h3 style={{ margin: "0 0 20px", color: "#263238", fontSize: "24px", fontWeight: 600 }}>
        Bill Generation Details
      </h3>
      {/* {locality && <div style={{ marginBottom: "12px" }}>Locality: {locality}</div>} */}
      {loading && <div>Loading bill generation details...</div>}
      {!loading && error && (
        <div role="alert" style={{ color: "#b00020", marginBottom: "16px" }}>
          {error}
        </div>
      )}
      {!loading && !error && billSchedulerStatuses.length === 0 && (
        <div>No bill generation status records found for this locality.</div>
      )}
      {!loading && !error && billSchedulerStatuses.length > 0 && (
        <div style={{ maxWidth: "100%", maxHeight: "65vh", overflow: "auto" }}>
          <table style={{ borderCollapse: "collapse", minWidth: "100%" }}>
            <thead>
              <tr>
                {columns.map(column => (
                  <th
                    key={column.key}
                    style={{ border: "1px solid #ddd", padding: "8px", textAlign: "left" }}
                  >
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {billSchedulerStatuses.map((status, index) => (
                <tr key={status.id || index}>
                  {columns.map(column => {
                    const value = status[column.key];
                    return (
                      <td
                        key={column.key}
                        style={{ border: "1px solid #ddd", padding: "8px", whiteSpace: "nowrap" }}
                      >
                        {value === null || value === undefined || value === ""
                          ? "-"
                          : column.format
                            ? column.format(value)
                            : value}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <button
        type="button"
        style={{
          width: "100%",
          height: "48px",
          marginTop: "16px",
          color: "#fff",
          backgroundColor: "#2448a5",
          border: "none",
          borderRadius: "8px",
          fontSize: "16px",
          fontWeight: 600,
          letterSpacing: "0.2px",
          cursor: "pointer",
          boxShadow: "0 2px 6px rgba(36, 72, 165, 0.25)",
        }}
        onClick={handleClose}
      >
        Close
      </button>
    </Dialog>
  );
};


