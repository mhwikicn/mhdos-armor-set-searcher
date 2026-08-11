import HRlimit from './HRlimit'
import SkilledItem from './SkilledItem'
import Slots from './Slots'

export default interface Decoration extends SkilledItem {
  name: string;
  requiredSlots: Slots;
  hrlimit: HRlimit;
  affectedByTorsoUp?: boolean;
  id?: string;
}
