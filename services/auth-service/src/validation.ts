import Joi from 'joi';

export const registerSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Email must be a valid email address',
        'any.required': 'Email is required',
    }),
    password:Joi.string().min(6).required().messages({
        'string.min':'password must be atleast 6 characters',
        'any.required':'password is required',
    })
})

export const loginSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Email must be a valid email address',
        'any.required': 'Email is required',
    }),
    password:Joi.string().min(6).required().messages({
        'string.min':'password must be atleast 6 characters',
        'any.required':'password is required',
    })
})

export const refreshTokenSchema=Joi.object({
    refreshToken:Joi.string().required().messages({
        'any.required':'refreshToken is required',
    })
})