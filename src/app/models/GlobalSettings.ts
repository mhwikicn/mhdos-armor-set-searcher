import ArmorType from '../../data-provider/models/equipment/ArmorType'
import HRlimit from '../../data-provider/models/equipment/HRlimit'
import Slots from '../../data-provider/models/equipment/Slots'

export default interface GlobalSettings {
  armorType: ArmorType
  weaponSlots: Slots
  armorHRlimit: HRlimit
  decoHRlimit: HRlimit
  limit: number
  enableNegativeSkills?: boolean
  defenseMode: 'min' | 'max';
}
