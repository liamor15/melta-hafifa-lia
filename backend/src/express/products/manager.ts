//import { DocumentNotFoundError } from "../../utils/errors.js";
import { driver } from "../../utils/neo4j.js";
import { IProducts } from "./interface.js";
// import { UserModel } from './model.js';

export class ProductsManager {
  static async getByQuery(
    query: Partial<IProducts>,
    _step: number,
    _limit?: number,
  ) {
    const cypherQuery = `
      MATCH (p:Product)
      WHERE p.name = $name
      RETURN p
    `;

    const result = await driver.executeQuery(cypherQuery, { name: query.name});

    return result

  }

  static async getCount(_query: Partial<IProducts>) {
    //TODO: NEO4J REQUESTS
  }

  static async getById(_id: string) {
    //TODO: NEO4J REQUESTS
  }

  static async createOne(_body: IProducts) {
    //TODO: NEO4J REQUESTS
  }

  static async updateOne(_id: string, _update: Partial<IProducts>) {
    //TODO: NEO4J REQUESTS
  }

  static async deleteOne(_id: string) {
    //TODO: NEO4J REQUESTS
  }
}
