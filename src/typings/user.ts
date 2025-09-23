import { User } from '@prisma/client';

export type JwtPayload = Omit<User, 'avatar' | 'bankAccountId' | 'bankOperationLinkId'>;
