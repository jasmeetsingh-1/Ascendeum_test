import "./resultsTable.css";
function ResultsTable({resultsArray}) {
  return (
    <div className="play-area-container">
        <div className="play-area-heading">Score card</div>
        <table className="results-table">
            <thead className="results-table-header">
                <tr>
                    <td>Mouse click number</td>
                    <td>Reaction time</td>
                </tr>
            </thead>
            <tbody>
                {resultsArray.map((item,idx)=>{
                    return (
                        <tr key={idx}>
                            <td>{idx+1}</td>
                            <td>{item.reactionTime}</td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
    </div>
  );
}

export default ResultsTable;
