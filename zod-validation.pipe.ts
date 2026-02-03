import { BadRequestException, PipeTransform } from "@nestjs/common";
import z, { ZodError } from "zod";
import { ZodSchema } from "zod/v3";


export class ZodValidationPipe implements PipeTransform {
    constructor(private schema: ZodSchema) { }
    transform(value: unknown, _) {
        try {
            const parsedValue = this.schema.parse(value);
            return parsedValue;
        } catch (error) {
            if (error instanceof ZodError)
                throw new BadRequestException({
                    message: 'Validation failed',
                    details: z.treeifyError(error)
                });
            throw new BadRequestException('Validation failed')
        }
    }
}