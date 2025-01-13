import { LaunchPadCardsCategory, useGetLaunchPad1Cards } from '@/queries/launchPadController';
import { Button, If, Image, Modal, Text } from '@cleartax/mint';
import { useToast } from '@cleartax/mtsg-ui';
import { CreateDefaultSchemaForOrgRequestTemplateTypeEnum } from 'clients/ingestion-config-service';
import { PRODUCT_NAME } from 'components/ImportFileDrawer/contants';
import { getErrorToastConfig } from 'config/notificationConfig';
import { useAuth } from 'enterprise-shell-remote/AuthService';
import React, { useMemo } from 'react';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import {
  useCreateDefaultSchema,
  useGetCheckSchemaCreated,
} from '../Queries/public-schema-details-controller-web-mvc-controller';
import * as OnboardingModalStyles from './OnboardingModal.module.scss';
import { getModalContent } from './utils';
import { Product } from '@/components/DataBrowser/types';
const OnboardingModal: React.FC<{ isGlStreamLicensingEnabled: boolean }> = ({ isGlStreamLicensingEnabled }) => {
  const { Toast } = useToast();
  const { data: launchpadCards } = useGetLaunchPad1Cards(
    isGlStreamLicensingEnabled ? LaunchPadCardsCategory.GL_DATA_BROWSER : undefined,
  );
  const isAccessibleThroughLicense = useMemo(() => {
    if (!isGlStreamLicensingEnabled) {
      return true;
    }
    let isLicenseAvailable = false;
    if (launchpadCards?.data) {
      isLicenseAvailable =
        launchpadCards?.data?.cards?.some((cardDetail) => cardDetail?.isAccessibleThroughLicense) ?? false;
    }
    return isLicenseAvailable;
  }, [launchpadCards, isGlStreamLicensingEnabled]);
  const {
    data: checkSchemaCreatedResponse,
    isLoading: fetchingUserOnboardingStatus,
    refetch: checkSchemaCreated,
  } = useGetCheckSchemaCreated(
    getWorkspaceIdFromStorage(),
    getOrgIdFromStorage(),
    isGlStreamLicensingEnabled ? Product.GL_STREAM : 'GST',
    'GENERAL_LEDGER',
    true,
  );
  const onSchemaCreationSuccess = () => {
    checkSchemaCreated();
  };
  const onSchemaCreationFailure = (err: any) => {
    Toast.add(
      getErrorToastConfig({
        message: err?.errors?.details ?? '',
      }),
    );
  };
  const { mutate: createDefaultSchema, isLoading } = useCreateDefaultSchema(
    getWorkspaceIdFromStorage(),
    getOrgIdFromStorage(),
    onSchemaCreationSuccess,
    onSchemaCreationFailure,
  );

  const showOnboardingModal =
    isAccessibleThroughLicense && !fetchingUserOnboardingStatus && !checkSchemaCreatedResponse?.data?.schemaCreated;
  const isSuperAdmin = useAuth()?.authState?.isSuperAdmin;
  const modalContent = getModalContent(isSuperAdmin);
  return (
    <Modal
      open={showOnboardingModal}
      closeOnClickOfOverlay={!isLoading}
      className={OnboardingModalStyles[isSuperAdmin ? 'wrapper' : 'wrapper-danger']}
      onClose={noop}
    >
      <div className={OnboardingModalStyles['container']}>
        <div className={OnboardingModalStyles['content-container']}>
          <div className={OnboardingModalStyles['content']}>
            <Text size={'medium'} className={OnboardingModalStyles['info']} bold='semibold'>
              {modalContent.headerTag}
            </Text>

            <Text size={'medium'} className={OnboardingModalStyles['header']} bold='bold'>
              {modalContent.header}
            </Text>
            {modalContent.descriptions.map((text: string, index: number) => (
              <Text size={'medium'} className={OnboardingModalStyles['description']} key={index}>
                {text}
              </Text>
            ))}
          </div>
          <If condition={Boolean(modalContent.action)}>
            <div>
              <Button
                text={modalContent.action?.text}
                loading={isLoading}
                disabled={isLoading}
                onClick={() => {
                  createDefaultSchema({
                    templateType: CreateDefaultSchemaForOrgRequestTemplateTypeEnum.GeneralLedger,
                  });
                }}
              ></Button>
            </div>
          </If>
        </div>
        <div className={OnboardingModalStyles['image-container']}>
          <Image imgSrc={modalContent?.image} />
        </div>
      </div>
    </Modal>
  );
};

// eslint-disable-next-line @typescript-eslint/no-empty-function
const noop = () => {};

export default OnboardingModal;
