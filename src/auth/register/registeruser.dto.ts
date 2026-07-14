import * as yup from 'yup';
import { Users } from '../auth.schema';

export const createUserSchema = yup.object({
  first_name: yup
    .string()
    .required('First Name is required')
    .min(2, 'Name must be at least 2 characters'),
  last_name: yup
    .string()
    .required('Last Name is required')
    .min(2, 'Name must be at least 2 characters'),
  Age: yup
    .number()
    .transform((value, originalValue) => originalValue === '' ? undefined : value)
    .integer()
    .min(0,'Age is required')
    .optional(),
  Gender: yup
    .string()
    .required('Gender is required')
    .min(4, 'Choose Male/Female'),
  
  Image: yup
    .string()
    .required('Upload your Image')
    .min(2, 'Name must be at least 2 characters'),

  UserID: yup
    .number()
    .required('Create UserID')
    .min(2, 'Name must be at least 2 characters'),

  Password: yup
    .string()
    .required('Password is required')
    .min(5, 'Password contain least 5 characters'),
});

export  class createuserdto{

    first_name!:string;
    last_name!: string;
    Age!: number;
    Gender!: string;
    Image!:string;
    UserID!: number;
    Password!: string;

}