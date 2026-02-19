import React, { useState } from 'react';
import { Table, Form, InputGroup, Button, Pagination } from 'react-bootstrap';
import PropTypes from 'prop-types';

const DynamicTable = ({
                          data,
                          columns,
                          pageSize = 10,
                          searchable = true,
                          sortable = false,
                          pagination = true,
                          onRowClick,
                          actions,
                          className = '',
                          striped = true,
                          hover = true,
                          bordered = true, // ✅ Default bordered=true
                          responsive = true,
                          // YANGI: Style override uchun props
                          tableClassName = '',
                          headerClassName = '',
                          rowClassName = '',
                          cellClassName = '',
                          actionCellClassName = '',
                          // Search uchun alohida style
                          searchPlaceholder = "Qidirish...",
                          showClearButton = true,
                          // Pagination uchun style
                          showPageInfo = true,
                      }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState({
        key: null,
        direction: 'asc'
    });

    // Search funksiyasi
    const filteredData = searchable && searchTerm
        ? data.filter(item =>
            columns.some(column =>
                String(item[column.key] || '')
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase())
            )
        )
        : data;

    // Sort funksiyasi
    const sortedData = sortable && sortConfig.key
        ? [...filteredData].sort((a, b) => {
            const aValue = a[sortConfig.key];
            const bValue = b[sortConfig.key];

            if (aValue < bValue) {
                return sortConfig.direction === 'asc' ? -1 : 1;
            }
            if (aValue > bValue) {
                return sortConfig.direction === 'asc' ? 1 : -1;
            }
            return 0;
        })
        : filteredData;

    // Pagination
    const totalPages = Math.ceil(sortedData.length / pageSize);
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedData = pagination
        ? sortedData.slice(startIndex, endIndex)
        : sortedData;

    // Qiymatni formatlash
    const formatValue = (value, column) => {
        if (column.format) {
            return column.format(value);
        }
        if (typeof value === 'boolean') {
            return value ? 'Ha' : 'Yo\'q';
        }
        if (value === null || value === undefined) {
            return '-';
        }
        return value;
    };

    // Render cell
    const renderCell = (item, column) => {
        if (column.render) {
            return column.render(item[column.key], item);
        }
        return formatValue(item[column.key], column);
    };

    return (
        <div className={`dynamic-table-wrapper ${className}`}>
            {/* Search bar - Agar kerak bo'lsa */}
            {searchable && (
                <div className="mb-3">
                    <InputGroup style={{ maxWidth: '400px' }}>
                        <Form.Control
                            type="text"
                            placeholder={searchPlaceholder}
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="search-input"
                        />
                        {showClearButton && searchTerm && (
                            <Button
                                variant="outline-secondary"
                                onClick={() => setSearchTerm('')}
                                size="sm"
                            >
                                Tozalash
                            </Button>
                        )}
                    </InputGroup>
                </div>
            )}

            {/* Jadval */}
            <div className={responsive ? "table-responsive" : ""}>
                <Table
                    striped={striped}
                    hover={hover}
                    bordered={bordered}
                    className={`dynamic-table ${tableClassName}`}
                >
                    <thead>
                    <tr className={headerClassName}>
                        {columns.map((column) => (
                            <th
                                key={column.key}
                                style={column.width ? { width: column.width } : {}}
                                className="simple"
                            >
                                <div className="header-content">
                                    <span>{column.title}</span>
                                </div>
                            </th>
                        ))}

                    </tr>
                    </thead>
                    <tbody>
                    {paginatedData.length > 0 ? (
                        paginatedData.map((item, index) => (
                            <tr
                                key={item.id || index}
                                className={`${rowClassName} ${onRowClick ? 'clickable-row' : ''}`}
                                onClick={() => onRowClick && onRowClick(item)}
                            >
                                {columns.map((column) => (
                                    <td
                                        key={column.key}
                                        className={cellClassName}
                                        style={column.cellStyle || {}}
                                    >
                                        {renderCell(item, column)}
                                    </td>
                                ))}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td
                                colSpan={columns.length + (actions ? 1 : 0)}
                                className="text-center py-4 text-muted"
                            >
                                Ma'lumot topilmadi
                            </td>
                        </tr>
                    )}
                    </tbody>
                </Table>
            </div>

            {/* Pagination */}
            {pagination && totalPages > 1 && (
                <div className="table-pagination mt-3 d-flex justify-content-between align-items-center">
                    {showPageInfo && (
                        <div className="page-info text-muted">
                            {startIndex + 1}-{Math.min(endIndex, sortedData.length)}
                        </div>
                    )}
                    <Pagination className="mb-0">
                        <Pagination.First
                            onClick={() => setCurrentPage(1)}
                            disabled={currentPage === 1}
                        />
                        <Pagination.Prev
                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                            disabled={currentPage === 1}
                        />

                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                            let pageNum;
                            if (totalPages <= 5) {
                                pageNum = i + 1;
                            } else if (currentPage <= 3) {
                                pageNum = i + 1;
                            } else if (currentPage >= totalPages - 2) {
                                pageNum = totalPages - 4 + i;
                            } else {
                                pageNum = currentPage - 2 + i;
                            }

                            return (
                                <Pagination.Item
                                    key={pageNum}
                                    active={pageNum === currentPage}
                                    onClick={() => setCurrentPage(pageNum)}
                                >
                                    {pageNum}
                                </Pagination.Item>
                            );
                        })}

                        <Pagination.Next
                            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                            disabled={currentPage === totalPages}
                        />
                        <Pagination.Last
                            onClick={() => setCurrentPage(totalPages)}
                            disabled={currentPage === totalPages}
                        />
                    </Pagination>
                </div>
            )}
        </div>
    );
};

DynamicTable.propTypes = {
    data: PropTypes.array.isRequired,
    columns: PropTypes.array.isRequired,
    pageSize: PropTypes.number,
    searchable: PropTypes.bool,
    sortable: PropTypes.bool,
    pagination: PropTypes.bool,
    onRowClick: PropTypes.func,
    actions: PropTypes.array,
    className: PropTypes.string,
    tableClassName: PropTypes.string,
    headerClassName: PropTypes.string,
    rowClassName: PropTypes.string,
    cellClassName: PropTypes.string,
    actionCellClassName: PropTypes.string,
    striped: PropTypes.bool,
    hover: PropTypes.bool,
    bordered: PropTypes.bool,
    responsive: PropTypes.bool,
    searchPlaceholder: PropTypes.string,
    showClearButton: PropTypes.bool,
    showPageInfo: PropTypes.bool,
};

export default DynamicTable;