import * as yup from 'yup';

export const profileUserSchema = yup.object({
  
  UserID: yup
    .number()
    .required('Enter UserID')
    .typeError('UserID must be a number')
});

export  class profiledto{

    UserID!: number;
    Password!: string;

}