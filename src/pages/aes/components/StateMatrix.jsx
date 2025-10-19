import React from 'react';

// This function converts a flat list of 16 hex strings into a 4x4 transposed matrix for display
const formatMatrix = (data) => {
  const matrix = Array(4).fill(null).map(() => Array(4));
  for (let i = 0; i < 16; i++) {
    matrix[i % 4][Math.floor(i / 4)] = data[i];
  }
  return matrix;
};

export function StateMatrix({ title, data, highlightChanges }) {
  const matrix = formatMatrix(data);
  const beforeMatrix = highlightChanges ? formatMatrix(highlightChanges) : null;

  return (
    <div>
      <h3 className="text-lg font-semibold text-cyan-300 mb-2">{title}</h3>
      <div className="p-4 bg-[#0a192f] border border-cyan-500/30 rounded-md inline-block">
        <table className="table-fixed border-collapse">
          <tbody>
            {matrix.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, colIndex) => {
                  const hasChanged = beforeMatrix && cell !== beforeMatrix[rowIndex][colIndex];
                  return (
                    <td
                      key={colIndex}
                      className={`w-12 h-12 text-center align-middle border border-cyan-500/20 text-lg transition-colors duration-300 ${
                        hasChanged ? 'bg-yellow-500/50 text-yellow-100' : 'text-cyan-300'
                      }`}
                    >
                      {cell}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}