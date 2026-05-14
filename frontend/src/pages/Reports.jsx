export default function Reports() {

  const downloadReport = () => {
    window.open(
      "http://127.0.0.1:8000/reports/excel",
      "_blank"
    );
  };

  return (
    <div>
      <h1>Reports</h1>

      <button onClick={downloadReport}>
        Download Excel Report
      </button>
    </div>
  );
}