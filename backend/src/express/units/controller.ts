import { Response } from "express";
import { TypedRequest } from "../../utils/zod.js";
import { UnitsManager } from "./manager.js";
import {
  createOneRequestSchema,
  deleteOneRequestSchema,
  getByIdRequestSchema,
  getByQueryRequestSchema,
  getCountRequestSchema,
  updateOneRequestSchema,
} from "./validator.schema.js";

export class UnitsController {
  static async getByQuery(
    req: TypedRequest<typeof getByQueryRequestSchema>,
    res: Response,
  ) {
    const { step, limit, ...query } = req.query;

    res.json(await UnitsManager.getByQuery(query, step, limit));
  }

  static async getCount(
    req: TypedRequest<typeof getCountRequestSchema>,
    res: Response,
  ) {
    res.json(await UnitsManager.getCount(req.query));
  }

  static async getById(
    req: TypedRequest<typeof getByIdRequestSchema>,
    res: Response,
  ) {
    res.json(await UnitsManager.getById(req.params.id));
  }

  static async createOne(
    req: TypedRequest<typeof createOneRequestSchema>,
    res: Response,
  ) {
    res.json(await UnitsManager.createOne(req.body));
  }

  static async updateOne(
    req: TypedRequest<typeof updateOneRequestSchema>,
    res: Response,
  ) {
    res.json(await UnitsManager.updateOne(req.params.id, req.body));
  }

  static async deleteOne(
    req: TypedRequest<typeof deleteOneRequestSchema>,
    res: Response,
  ) {
    res.json(await UnitsManager.deleteOne(req.params.id));
  }
}
