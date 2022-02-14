import { Repository, ObjectLiteral } from "typeorm"

interface Page<T> {
    page: number
    pages: number
    count: number
    items: T[]
}

export abstract class BaseRepository<T extends ObjectLiteral> extends Repository<T> {
    
    async paginate(page: string | number, perPage: string | number = 10, others = {}): Promise<Page<T>> {

        const intPage = typeof(page) === 'string' ? parseInt(page, 10) : page
        const intPerPage = typeof(perPage) === 'string' ? parseInt(perPage, 10) : perPage
    
        const [ items, count ] = await this.findAndCount({
            skip: (intPage - 1) * intPerPage,
            take: intPerPage,
            ...others
        })

        return {
            page: intPage,
            pages: Math.ceil(count / intPerPage),
            count,
            items
        }
    } 
}
