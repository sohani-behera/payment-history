import React, { useEffect, useMemo, useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TablePagination, Chip, Button, ButtonGroup, Box, Typography, TableFooter, TableSortLabel
} from '@mui/material';
import { api } from '../api';
import { format } from 'date-fns';

const STATUS_OPTIONS = ['all','paid','pending','overdue'];

export default function PaymentsTable({ customerId }) {
  const [status, setStatus] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [order, setOrder] = useState('desc');
  const [page, setPage] = useState(0);
  const rowsPerPage = 10;
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const params = { page: page+1, limit: rowsPerPage, sortBy, order };
    if (status && status !== 'all') params.status = status;
    api.get(`/customers/${customerId}/payments`, { params })
      .then(res => {
        setData(res.data.data || res.data);
        setTotal(res.data.total ?? (Array.isArray(res.data) ? res.data.length : 0));
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [customerId, status, sortBy, order, page]);

  const handleSort = (field) => {
    if (sortBy === field) setOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    else { setSortBy(field); setOrder('desc'); }
  };

  const counts = useMemo(() => {
    const c = { paid:0, pending:0, overdue:0 };
    data.forEach(d => c[d.status] = (c[d.status] || 0) + 1);
    return c;
  }, [data]);

  const totalAmount = useMemo(() => data.reduce((s, i) => s + Number(i.amount || 0), 0), [data]);

  return (
    <Box>
      <Box sx={{ display:'flex', justifyContent:'space-between', alignItems:'center', mb:2 }}>
        <ButtonGroup variant="outlined">
          {STATUS_OPTIONS.map(opt => (
            <Button key={opt} variant={status===opt ? 'contained' : 'outlined'} onClick={() => { setStatus(opt); setPage(0); }}>
              {opt === 'all' ? 'All' : opt.charAt(0).toUpperCase()+opt.slice(1)} {opt !== 'all' && `(${counts[opt]||0})`}
            </Button>
          ))}
        </ButtonGroup>
        <Box>
          <Typography variant="subtitle1">Total Records (page): {data.length}</Typography>
          <Typography variant="subtitle1">Total Amount (page): {new Intl.NumberFormat('en-US', { style:'currency', currency:'USD' }).format(totalAmount)}</Typography>
        </Box>
      </Box>

      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ backgroundColor: 'action.hover' }}>
              <TableCell>Invoice Number</TableCell>
              <TableCell>Customer Name</TableCell>
              <TableCell align="right">
                <TableSortLabel active={sortBy==='amount'} direction={sortBy==='amount' ? order : 'asc'} onClick={() => handleSort('amount')}>Amount</TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel active={sortBy==='date'} direction={sortBy==='date' ? order : 'desc'} onClick={() => handleSort('date')}>Date</TableSortLabel>
              </TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Days Overdue</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {data.map((row) => (
              <TableRow key={row.id} sx={{ '&:nth-of-type(odd)': { backgroundColor: 'action.selected' }, '&:hover': { backgroundColor: 'action.focus' } }}>
                <TableCell>{row.invoiceNumber}</TableCell>
                <TableCell>{row.customerName}</TableCell>
                <TableCell align="right">{new Intl.NumberFormat('en-US',{style:'currency', currency:'USD'}).format(row.amount)}</TableCell>
                <TableCell>{format(new Date(row.date), 'MM/dd/yyyy')}</TableCell>
                <TableCell>
                  <Chip label={row.status} size="small" sx={{ bgcolor: row.status === 'paid' ? 'success.main' : row.status === 'pending' ? 'warning.main' : 'error.main', color: 'white' }} />
                </TableCell>
                <TableCell>{row.status === 'overdue' ? (row.daysOverdue ?? '-') : '-'}</TableCell>
              </TableRow>
            ))}
          </TableBody>

          <TableFooter>
            <TableRow>
              <TableCell colSpan={2}>
                <Typography variant="subtitle2">Summary (page)</Typography>
                <Typography variant="body2">Total Records: {data.length}</Typography>
              </TableCell>
              <TableCell align="right">
                <Typography variant="subtitle2">Total Amount</Typography>
                <Typography variant="body2">{new Intl.NumberFormat('en-US',{style:'currency', currency:'USD'}).format(totalAmount)}</Typography>
              </TableCell>
              <TableCell colSpan={3} />
            </TableRow>
          </TableFooter>
        </Table>
      </TableContainer>

      <TablePagination component="div" count={total} page={page} onPageChange={(e, newPage) => setPage(newPage)} rowsPerPage={rowsPerPage} rowsPerPageOptions={[rowsPerPage]} />
    </Box>
  );
}
