import { getCollections } from '@vivid-pixel/fake-api';
import type { Request, Response } from '@vivid-pixel/fake-api/http';

export const get = async (_req: Request, res: Response) => {
    const { orders }: any = getCollections();
    // Acessa a coleção de pedidos e envia como resposta
    res.json(orders);
};
