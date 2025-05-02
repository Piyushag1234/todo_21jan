import React, { useState } from 'react';
// components
import { Image, Stack, StackDirection, Tag, Text } from '@cleartax/mint';
import { Button } from '@cleartax/mtsg-ui';
import { FOLDER_DOWNLOAD_IMAGE } from 'one-integration/constants/urls';
import { CircleWavyCheckIcon } from '@cleartax/icons';
import ViewCertificate from 'one-integration/components/CreateConnections/components/CertificateDetails/ViewCertificate';
// styles
import * as Styles from './SetupErp.module.scss';
import { useCreateConnectionsContext } from 'one-integration/components/CreateConnections/states';
import get from 'lodash/get';

const DownloadPackage: React.FC = () => {
  const [isPatFileDownloading, setPatFileDownloading] = useState(false);
  const {
    createConnectionState: { erpContent },
  } = useCreateConnectionsContext();

  const downloadPatFile = async () => {
    const url = get(erpContent, 'patFileUrl', '');
    setPatFileDownloading(true);
    const response = await fetch(url);
    const blob = await response.blob();
    const urlBlob = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = urlBlob;
    // link.download = 'filename.ext'; // Set the file name here
    document.body.appendChild(link);
    link.click();
    link.remove();
    setPatFileDownloading(false);
  };

  const fileDetails = {
    name: 'SAP PAT File',
    size: '220 MB',
  };

  return (
    <Stack direction={StackDirection.TopDown} className={Styles['form-content']}>
      <Stack className={Styles['card-content']}>
        <Stack>
          <Image imgSrc={FOLDER_DOWNLOAD_IMAGE} />
          <Stack direction={StackDirection.TopDown} className={Styles['header-details']}>
            <Tag size='sm' variant='purple' className={Styles['card-tag']}>
              <span className={Styles['tag-content']}>
                <CircleWavyCheckIcon width='1rem' height='1rem' />
                <span>SAP Certified</span>
              </span>
            </Tag>
            <Text className={Styles['title']}>{fileDetails.name}</Text>
            {/* <Text className={Styles['sub-title']}>{fileDetails.size}</Text> */}
          </Stack>
        </Stack>
        <Button
          variant='outlined'
          text='Download package'
          onClick={downloadPatFile}
          loading={isPatFileDownloading}
          disabled={isPatFileDownloading}
        />
      </Stack>
      <Stack direction={StackDirection.TopDown} className={Styles['footer-box']}>
        <Text className={Styles['footer-box-title']}>What does it mean to be SAP Certified?</Text>
        <Text className={Styles['footer-box-subtitle']}>
          {
            "Unlock the power of SAP with our certified Clear Compliance Add-on Solution! It's officially certified by SAP,  ensuring seamless integration and top-notch compliance. Pointers (need to define this detail)"
          }
        </Text>
      </Stack>
      <ViewCertificate noBackground />
    </Stack>
  );
};

export default DownloadPackage;
