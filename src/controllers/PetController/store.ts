import { Request, Response } from 'express'

const store = async (req: Request, res: Response) => {
    try {
        throw new Error('Em implementação')
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

export default store
