import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';
import { ObjectSchema } from 'yup';

@Injectable()
export class YupValidationPipe implements PipeTransform {
  constructor(private schema: ObjectSchema<any>) {}

  async transform(value: any) {
    try {
      // abortEarly: false captures all validation errors, not just the first one
      const validatedValue = await this.schema.validate(value, {
        abortEarly: false,
        stripUnknown: true, // Automatically removes unmapped properties
      });
      return validatedValue;
    } catch (err: any) {
      // Intercept the validation error and format it neatly for the API client
      const errors = err.inner.map((error: any) => ({
        field: error.path,
        message: error.message,
      }));
      
      throw new BadRequestException({
        statusCode: 400,
        message: 'Validation failed',
        errors,
      });
    }
  }
}
