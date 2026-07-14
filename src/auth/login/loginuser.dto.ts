import * as yup from 'yup';
import { Users } from '../auth.schema';

export const loginUserSchema = yup.object({
  
  UserID: yup
    .number()
    .required('Enter UserID')
    .typeError('UserID must be a number'),

  Password: yup
    .string()
    .required('Password is required')
    .min(5, 'Password contain least 5 characters'),
});

export  class loginuserdto{

    UserID!: number;
    Password!: string;

}