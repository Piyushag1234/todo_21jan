import React from 'react';
import get from 'lodash/get';
import noop from 'lodash/noop';
import cn from 'classnames';
// components
import { EditFormBuilder, FormBuilderVariantType } from '@cleartax/mtsg-ui';
import { Button, If, Label, Stack, StackDirection } from '@cleartax/mint';
// types
import { CustomFormBuilderProps } from './types';
import { ValidationRuleEnum } from 'one-integration/components/CreateConnections/components/InputConnectionDetails/components/ConnectionsForm/contants';
// styles
import * as Styles from './CustomFormBuilder.module.scss';

const CustomFormBuilder: React.FC<CustomFormBuilderProps> = ({
  config,
  children,
  noSectionDivider = false,
  actionText = '',
  formData,
  actionCallback = noop,
}) => {
  const customFormFields = config.flatMap((field) => field.fieldConfig.filter((field) => field.type === 'CUSTOM'));

  const FormBuilderStyles = cn({
    [Styles['mandatory-fields-container']]: true,
    [Styles['hide-section-divider']]: noSectionDivider,
  });

  return (
    <Stack className={FormBuilderStyles} direction={StackDirection.TopDown}>
      <EditFormBuilder variant={FormBuilderVariantType.VERTICAL_LABEL_FREE} groupConfig={config} formData={formData}>
        {customFormFields.map((field) => (
          <Stack key={field.id}>
            <Label size={'sm'} className={Styles['label-text']} text={get(field, 'label', '')} />
            <If condition={!!field.validations?.some((item) => item.rule === ValidationRuleEnum.REQUIRED)}>
              <Label className={Styles['required-label']} size={'sm'} text='*' />
            </If>
          </Stack>
        ))}
      </EditFormBuilder>
      <If condition={!!children}>{children}</If>
      <If condition={!!actionText}>
        <Button hierarchy='outlined-primary' className={Styles['action-button']} onClick={actionCallback}>
          {actionText}
        </Button>
      </If>
    </Stack>
  );
};

export default CustomFormBuilder;
