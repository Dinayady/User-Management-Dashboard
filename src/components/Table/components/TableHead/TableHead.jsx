import React from 'react'

export const TableHead = ({ columns }) => {
    return (
        <thead>
            <tr>
                {
                    columns.map((col, index) => (
                        <th key={index}>
                            <div>
                                <span>
                                    {col.title}
                                </span>
                            </div>
                        </th>
                    ))
                }
            </tr>
        </thead>
    )
}
