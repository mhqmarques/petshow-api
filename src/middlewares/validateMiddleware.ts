import { NextFunction, Request, Response } from 'express'
import { AnySchema } from 'yup'

export const validateMiddleware =
  (schema: AnySchema) =>(
  async (request: Request, response: Response, next: NextFunction) => {
    try {
      await schema.validate({
        body: request.body,
        query: request.query,
        params: request.params,
      })

      return next()
    } catch (error) {
      return response.status(400).json({
        type: error.name,
        message: error.message,
      })
    }
  })
