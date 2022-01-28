import { Request, Response } from 'express'

const destroy = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        throw new Error('Em implementação')
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

export default destroy
