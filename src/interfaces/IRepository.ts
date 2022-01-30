import { Repository } from 'typeorm'

export interface IRepository<T> extends Repository<T> {
  push: (data:{}) => Promise<T>
}
