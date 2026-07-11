export interface User{
    id:string;
    email:string;
    createdAt:Date;
    updatedAt:Date;
}

export interface ApiResponse<T> {
    success: boolean;
    data ?:T;
    message: string;
    error?:string;
    errors?:Record<string, string[]>;
}