declare namespace Express {
  import { User } from '../entities/User'

  export interface Request {
    user?: User;
  }
}
