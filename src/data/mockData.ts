

import { Hotel } from '@/types/hotel';
import { abidjanHotels } from './hotels/abidjanHotels';
import { additionalAbidjanHotels } from './hotels/additionalAbidjanHotels';
import { grandsBassinHotels } from './hotels/grandsBassinHotels';
import { lagunes1Hotels } from './hotels/lagunes1Hotels';
import { lagunes2Hotels } from './hotels/lagunes2Hotels';

export const mockHotels: Hotel[] = [
  ...abidjanHotels,
  ...additionalAbidjanHotels,
  ...grandsBassinHotels,
  ...lagunes1Hotels,
  ...lagunes2Hotels
];

export { communes } from './communes';

