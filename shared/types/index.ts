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

export interface AuthTokens{
    accessToken:string;
    refreshToke:string;
}

export interface JWTPayload{
    userId:string;
    email:string;
    iat:string;
    exp:string;
}

export class ServiceError extends Error{
    statusCode:number;
    code?:string;
    details:string;

    constructor(message: string, statusCode: number, code?: string, details?: string) {
        super(message);
        this.name = "ServiceError";
        this.statusCode = statusCode;
        this.code = code;
        this.details = details || "";
    }
}