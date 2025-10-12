import { getCollections } from '@vivid-front/fake-api';
export const get = async (_req, res) => {
    const { users } = getCollections();
    res.json(users);
};
//# sourceMappingURL=users.js.map