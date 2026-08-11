import ArmorType from '../../data-provider/models/equipment/ArmorType'
import EquipmentMin from '../../data-provider/models/equipment/EquipmentMin'
import HRlimit from '../../data-provider/models/equipment/HRlimit'
import Slots from '../../data-provider/models/equipment/Slots'
import SkillActivation from '../../data-provider/models/skills/SkillActivation'

export default interface SearchConstraints {
    weaponSlots: Slots;
    armorType: ArmorType;
    armorHRlimit: HRlimit,
    decoHRlimit: HRlimit,
    skillActivations: SkillActivation[];
    limit: number;
    pins: (EquipmentMin | undefined)[];
    exclusions: EquipmentMin[][];
    defenseMode: 'min' | 'max';
}
