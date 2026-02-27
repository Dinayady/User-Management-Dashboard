import { renderCellContent } from "./utils/renderCellContent";

export const TableRow = ({ user, columns }) => {
  return (
    <tr role="button" tabIndex={0}>
      {columns.map(column => (
        <td key={column.key}>
          {renderCellContent(user, column)}
        </td>
      ))}
    </tr>
  );
};