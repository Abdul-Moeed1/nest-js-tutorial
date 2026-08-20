import * as joi from 'joi';

export const createJobSchema = joi.object({
  companyName: joi.string().required(),
  title: joi.string().required(),
  email: joi.string().email().required(),
  experience: joi.number().integer().required(),
  salary: joi.number().required(),
  tags: joi.array().items(joi.string()).min(0),
  isActive: joi.boolean(),
});
