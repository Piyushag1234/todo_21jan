import React, { useState } from 'react';
import cn from 'classnames';
// components
import { Stack, Image, Button, Modal, Text } from '@cleartax/mint';
// constants
import {
  SAP_CONNECTION_CERTIFICATE_IMAGE,
  SAP_CONNECTION_CERTIFICATE_SMALL_IMAGE,
} from 'one-integration/constants/urls';
// styles
import * as Styles from './CertificateDetails.module.scss';

const ViewCertificate: React.FC<{ noBackground?: boolean }> = ({ noBackground = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const onClose = (): void => {
    setIsOpen(false);
  };
  const handleViewCertificate = (): void => {
    setIsOpen(true);
  };

  return (
    <Stack className={Styles['certificate-details']}>
      <Image imgSrc={SAP_CONNECTION_CERTIFICATE_SMALL_IMAGE} className={Styles['sap-certificate-img']} />
      <Button
        hierarchy='text-primary'
        className={cn({ [Styles['view-certificate']]: !noBackground })}
        onClick={handleViewCertificate}
      >
        View certificate
      </Button>
      <Modal open={isOpen} onClose={onClose} className={Styles['sap-certificate-modal']}>
        <Modal.Header>
          <Text className={'modal-header'}>SAP Certificate</Text>
        </Modal.Header>
        <Modal.Content className={Styles['sap-certificate-container']}>
          <Image imgSrc={SAP_CONNECTION_CERTIFICATE_IMAGE} className={Styles['sap-certificate-big-img']} />
        </Modal.Content>
      </Modal>
    </Stack>
  );
};

export default ViewCertificate;
