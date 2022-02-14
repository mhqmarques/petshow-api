"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseRepository = void 0;
const typeorm_1 = require("typeorm");
class BaseRepository extends typeorm_1.Repository {
    async paginate(page, perPage = 10, others = {}) {
        const intPage = typeof (page) === 'string' ? parseInt(page, 10) : page;
        const intPerPage = typeof (perPage) === 'string' ? parseInt(perPage, 10) : perPage;
        const [items, count] = await this.findAndCount({
            skip: (intPage - 1) * intPerPage,
            take: intPerPage,
            ...others
        });
        return {
            page: intPage,
            pages: Math.ceil(count / intPerPage),
            count,
            items
        };
    }
}
exports.BaseRepository = BaseRepository;
