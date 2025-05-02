import React from 'react';
import cn from 'classnames';
import get from 'lodash/get';
// components
import { If, Label, Stack, StackDirection, Text } from '@cleartax/mint';
import CustomTagField from 'one-integration/components/commons/CustomTagField';
// constants
import { emailRegex } from 'one-integration/constants/regex';
// styles
import * as Styles from '../../InputConnectionDetails.module.scss';

export interface EmailFormFieldProps {
  listOfEmails: string[];
}
const EmailFormField: React.FC<EmailFormFieldProps> = ({ listOfEmails }) => {
  const [emails, setEmail] = React.useState<Map<string, boolean>>(new Map<string, boolean>());
  const emailSuggestionRef = React.useRef<HTMLDivElement>(null);

  const onAddEmail = (email: string, isValid: boolean) => {
    setEmail(new Map(emails.set(email, isValid)));
  };

  const onRemove = (val: string) => {
    const newMap = new Map(emails);
    newMap.delete(val);
    setEmail(newMap);
  };

  const validation = (val: string) => {
    return emailRegex.test(val);
  };

  const handleAddEmailFromSuggestion = (email: string) => {
    setEmail(new Map(emails.set(email, true)));
    emailSuggestionRef.current?.classList.add('hidden');
  };

  const getFullName = (firstName: string, lastName: string) => {
    return `${firstName} ${lastName}`;
  };

  const SuggestionBoxStyles = cn(Styles['field-container'], Styles['relative-container']);

  return (
    <Stack className={Styles['form-field-container']}>
      <Stack className={Styles['form-label-container']}>
        <Label size='sm' className={Styles['label-text']} text='Notification email IDs' />
        <Label className={Styles['required-label']} size={'sm'} text='*' />
      </Stack>
      <Stack className={SuggestionBoxStyles}>
        <CustomTagField filedValues={emails} onAdd={onAddEmail} checkValidation={validation} onRemove={onRemove} />
        <If condition={[]?.length > 0}>
          <Stack ref={emailSuggestionRef} className={Styles['user-suggestion-container']}>
            <Stack className={Styles['suggestion-box']}>
              {listOfEmails?.map((item) => (
                <Stack
                  direction={StackDirection.TopDown}
                  className={Styles['interactive-dropdown-item']}
                  key={get(item, 'user.userId', '')}
                  onClick={() => handleAddEmailFromSuggestion(get(item, 'user.email', ''))}
                >
                  <Text size='xsmall' colorClass='text-gray-800'>
                    {getFullName(get(item, 'user.firstName', ''), get(item, 'user.lastName', ''))}
                  </Text>
                  <Text size='xsmall' colorClass='text-gray-600'>
                    {get(item, 'user.email', '')}
                  </Text>
                </Stack>
              ))}
            </Stack>
          </Stack>
        </If>
      </Stack>
    </Stack>
  );
};

export default EmailFormField;
