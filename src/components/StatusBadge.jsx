function StatusBadge({ status }) {

  const statusClass = {
    Available: "status-available",
    Reserved: "status-reserved",
    Sold: "status-sold",
  };

  return (
    <span className={`status-badge ${statusClass[status] || ""}`}>
      {status}
    </span>
  );
}

export default StatusBadge;