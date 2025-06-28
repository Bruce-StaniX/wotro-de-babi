
import { Hotel } from '@/types/hotel';
import { abidjanHotels } from './hotels/abidjanHotels';
import { grandsBassinHotels } from './hotels/grandsBassinHotels';
import { lagunes1Hotels } from './hotels/lagunes1Hotels';
import { lagunes2Hotels } from './hotels/lagunes2Hotels';

export const mockHotels: Hotel[] = [
  ...abidjanHotels,
  ...grandsBassinHotels,
  ...lagunes1Hotels,
  ...lagunes2Hotels
];

export { communes } from './communes';
