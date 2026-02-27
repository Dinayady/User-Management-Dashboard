import { FC } from "react";

import { User } from "../../../../types/user/user.types";
import { Column } from "../../types/column.types";

import { renderCellContent } from "./utils/renderCellContent";

type TableRowProps = {
  user: User;
  columns: Column[];
}

export const TableRow: FC<TableRowProps> = ({ user, columns }) => {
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