import { GL_STREAM_NOT_ENABLED_CONTENT, GL_STREAM_NOT_ENABLED_WORKSPACE_OWNER_CONTENT } from './constants';

export const getModalContent = (isAdmin?: boolean): Record<string, any> => {
  return Boolean(isAdmin) ? GL_STREAM_NOT_ENABLED_WORKSPACE_OWNER_CONTENT : GL_STREAM_NOT_ENABLED_CONTENT;
};
