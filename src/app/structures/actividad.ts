export enum IStatus {
    Created,
    Completed,
    Failed,
    Expired
}

export interface IActividad {
    id?: string;
    content: string;
    status: IStatus;
    description?: string;
    createdAt?: any;
    deadline?: any;
}

