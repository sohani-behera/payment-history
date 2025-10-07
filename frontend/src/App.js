import React from 'react';
import { Container, Typography, Paper } from '@mui/material';
import PaymentsTable from './components/PaymentsTable';

function App() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Customer Payment History</Typography>
      <Paper sx={{ p: 2 }}>
        <PaymentsTable customerId="cust-123" />
      </Paper>
    </Container>
  );
}

export default App;
