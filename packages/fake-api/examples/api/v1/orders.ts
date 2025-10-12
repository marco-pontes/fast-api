import { getCollections } from '@vivid-front/fake-api';
import type { Request, Response } from '@vivid-front/fake-api/http';

export const get = async (_req: Request, res: Response) => {
    const { orders }: any = getCollections();
    // Acessa a coleção de pedidos e envia como resposta
    res.json(orders);
};
