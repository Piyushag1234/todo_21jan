export enum HarvesterNotificationType {
  IN_PROGRESS = 'IN_PROGRESS',
  SUCCESS = 'SUCCESS',
  FAILURE = 'FAILURE',
}

export interface PullsNotification {
  activityType: EventTypes;
  activityStatus: HarvesterNotificationType;
  id: string;
  meta: Record<string, any>; // any as type cannot be determined here
}

export enum EventTypes {
  REPORT_GENERATION = 'REPORT_GENERATION',
}

export interface NotificationPayload {
  activityType: EventTypes;
  activityStatus: HarvesterNotificationType;
  status: HarvesterNotificationType;
  id: string;
  meta: Record<string, any>; // any as type cannot be determined here
  activityId: string;
}

export type Message = {
  [key: string]: Record<string, string>;
};

export interface ContentMapper {
  [key: string]: Record<string, React.ReactNode>;
}

export type HeadingIconMapper = ContentMapper;

export enum ActionType {
  download = 'download',
  redirect = 'redirect',
}

export interface ActionValue {
  type: ActionType;
  label: string;
  icon?: React.ReactNode;
}

export interface ActionMapper {
  [key: string]: {
    [key: string]: ActionValue;
  };
}
