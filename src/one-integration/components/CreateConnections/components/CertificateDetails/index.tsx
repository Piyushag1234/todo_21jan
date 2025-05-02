import React from 'react';
// components
import { Stack, StackDirection, Text, If } from '@cleartax/mint';
import ViewCertificate from './ViewCertificate';
// types
import { CertificateDetailsProps } from './types';
// styles
import * as Styles from './CertificateDetails.module.scss';

const CertificateDetails: React.FC<CertificateDetailsProps> = ({ inShort = false }) => {
  return (
    <Stack direction={StackDirection.TopDown} className={Styles['footer-text-box']}>
      <If condition={!inShort}>
        <Text className={Styles['footer-text']}>🎖️ Trusted by SAP</Text>
      </If>
      <Text className={Styles['subtitle-text']}>We are a SAP certified solution</Text>
      <ViewCertificate />
    </Stack>
  );
};

export default CertificateDetails;
