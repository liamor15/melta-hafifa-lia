import { Router } from 'express';
import { validateRequest, wrapController } from '../../utils/express/wrappers.js';
import { UnitsController } from './controller.js';
import {
    createOneRequestSchema,
    deleteOneRequestSchema,
    getByIdRequestSchema,
    getByQueryRequestSchema,
    getCountRequestSchema,
    updateOneRequestSchema,
} from './validator.schema.js';

export const productsRouter = Router();

productsRouter.get('/', validateRequest(getByQueryRequestSchema), wrapController(UnitsController.getByQuery));

productsRouter.get('/count', validateRequest(getCountRequestSchema), wrapController(UnitsController.getCount));

productsRouter.get('/:id', validateRequest(getByIdRequestSchema), wrapController(UnitsController.getById));

productsRouter.post('/', validateRequest(createOneRequestSchema), wrapController(UnitsController.createOne));

productsRouter.put('/:id', validateRequest(updateOneRequestSchema), wrapController(UnitsController.updateOne));

productsRouter.delete('/:id', validateRequest(deleteOneRequestSchema), wrapController(UnitsController.deleteOne));
