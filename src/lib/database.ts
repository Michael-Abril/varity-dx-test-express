import { db } from '@varity-labs/sdk';
import type { User} from '../types';

export { db };
export const users = () => db.collection<User>('users');
