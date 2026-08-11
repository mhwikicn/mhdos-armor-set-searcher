import EquipmentCategory from './EquipmentCategory'
import EquipmentMin from './EquipmentMin'
import HRlimit from './HRlimit'
import Slots from './Slots'

export default interface Equipment extends EquipmentMin {
  name: string;
  slots: Slots;
  category: EquipmentCategory;
  hrlimit: HRlimit;
  id?: string;
}
