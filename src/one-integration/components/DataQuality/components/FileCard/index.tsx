import React from 'react';
import { Stack, Image, Text } from '@cleartax/mint';
import * as Styles from './FileCard.module.scss';
import { FOLDER_DOWNLOAD_IMAGE } from 'one-integration/constants/urls';

const FileCard: React.FC<{ fileDetails: { name: string }; children: React.ReactNode }> = ({
  fileDetails,
  children,
}) => {
  return (
    <Stack className={Styles['card-content']}>
      <Stack>
        <Image imgSrc={FOLDER_DOWNLOAD_IMAGE} />
        <Text className={Styles['title']}>{fileDetails.name}</Text>
      </Stack>
      {children}
    </Stack>
  );
};

export default FileCard;
