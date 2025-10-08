import React from 'react';
import { Grid } from '@mui/material';
import { useLocation } from 'react-router-dom';
import { FbDefaultForm } from './fb-elements/index';

const FormLayouts = () => {
  const location = useLocation();
  const userData = location.state?.userData;

  return (
    <Grid container spacing={0}>
      <Grid item sm={12}>
        <FbDefaultForm userData={userData} />
      </Grid>
    </Grid>
  );
};

export default FormLayouts;
