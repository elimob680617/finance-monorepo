'use client';

import React from 'react';
import { enqueueSnackbar, useSnackbar, VariantType } from 'notistack';

// eslint-disable-next-line @typescript-eslint/no-unused-vars,no-unused-vars
let useSnackbarRef: any;
export const SnackbarUtilsConfigurator: React.FC = () => {
  useSnackbarRef = useSnackbar();
  return null;
};

const util = {
  success(msg: string) {
    this.toast(msg, 'success');
  },
  warning(msg: string) {
    this.toast(msg, 'warning');
  },
  info(msg: string) {
    this.toast(msg, 'info');
  },
  error(msg: string) {
    this.toast(msg, 'error');
  },
  toast(msg: string, variant: VariantType = 'default') {
    if (typeof window !== 'undefined') {
      enqueueSnackbar(msg, {
        variant,
        autoHideDuration: 1500,
        anchorOrigin: { vertical: 'top', horizontal: 'center' },
        className: 'whitespace-pre-line',
      });
    }
  },
};

export default util;
