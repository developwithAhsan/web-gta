import type {CheatName} from '../simulation/nativeCheats';

export interface CheatEntry {
  code:string;
  effect:string;
  name:CheatName|null;
  group:string;
  vehicle:boolean;
  unavailable:boolean;
}

// Some original PC codes only flip an unused flag in the browser port.
const unavailable = new Set<CheatName>(['invisibleCar','carsFly','boatsFly']);
const catalogue: Record<string, [string, string, CheatName|null][]> = {
  'Weapons & health': [
    ['LXGIWYL', 'Street weapons', 'weaponSet1'],
    ['PROFESSIONALSKIT', 'Professional weapons', 'weaponSet2'],
    ['UZUMYMW', 'Heavy weapons', 'weaponSet3'],
    ['HESOYAM', 'Health, armor & $250,000', 'moneyArmourHealth'],
    ['BAGUVIX', 'Resist weapon damage', 'infiniteHealth'],
    ['CVWKXAM', 'Infinite oxygen', 'infiniteOxygen'],
    ['ANOSEONGLASS', 'Adrenaline rush', 'adrenaline'],
    ['FULLCLIP', 'Infinite ammo, no reload', 'infiniteAmmo'],
  ],
  'Police & stats': [
    ['TURNUPTHEHEAT', 'Add two wanted stars', 'wantedLevelUp'],
    ['TURNDOWNTHEHEAT', 'Clear wanted level', 'wantedLevelDown'],
    ['BTCDBCB', 'Max fat', 'fat'],
    ['BUFFMEUP', 'Max muscle', 'muscle'],
    ['KVGYZQK', 'Skinny build', 'skinny'],
    ['AEZAKMI', 'Never wanted', 'neverWanted'],
    ['BRINGITON', 'Six wanted stars', 'sixStars'],
    ['WORSHIPME', 'Max respect', 'maxRespect'],
    ['HELLOLADIES', 'Max sex appeal', 'maxSexAppeal'],
    ['VKYPQCF', 'Max stamina', 'maxStamina'],
    ['PROFESSIONALKILLER', 'Hitman weapon skills', 'weaponSkills'],
    ['NATURALTALENT', 'Max vehicle skills', 'vehicleSkills'],
  ],
  'Spawn': [
    ['AIWPRTON', 'Rhino tank', 'rhino'],
    ['OLDSPEEDDEMON', 'Bloodring Banger', 'bloodringBanger'],
    ['JQNTDMH', 'Rancher', 'rancher'],
    ['VROCKPOKEY', 'Hotring Racer A', 'hotringA'],
    ['VPJTQWV', 'Hotring Racer B', 'hotringB'],
    ['WHERESTHEFUNERAL', 'Romero hearse', 'romero'],
    ['CELEBRITYSTATUS', 'Stretch limousine', 'stretch'],
    ['TRUEGRIME', 'Trashmaster', 'trashmaster'],
    ['RZHSUEW', 'Caddy', 'caddy'],
    ['JUMPJET', 'Hydra jet', 'hydra'],
    ['KGGGDKP', 'Vortex hovercraft', 'vortex'],
    ['AIYPWZQP', 'Get a parachute', 'parachute'],
    ['ROCKETMAN', 'Get a jetpack', 'jetpack'],
    ['OHDUDE', 'Hunter helicopter', 'hunter'],
    ['FOURWHEELFUN', 'Quad bike', 'quad'],
    ['AMOMHRER', 'Tanker truck', 'tanker'],
    ['ITSALLBULL', 'Dozer', 'dozer'],
    ['FLYINGTOSTUNT', 'Stunt plane', 'stuntPlane'],
    ['MONSTERMASH', 'Monster truck', 'monsterTruck'],
  ],
  'Vehicles': [
    ['CPKTNWT', 'Destroy all vehicles', 'blowUpCars'],
    ['WHEELSONLYPLEASE', 'Invisible cars', 'invisibleCar'],
    ['STICKLIKEGLUE', 'Perfect handling', 'perfectHandling'],
    ['ZEIIVG', 'Green traffic lights', 'greenLights'],
    ['YLTEICZ', 'Aggressive drivers', null],
    ['LLQPFBN', 'Pink traffic', 'pinkTraffic'],
    ['IOWDLAC', 'Black traffic', 'blackTraffic'],
    ['FLYINGFISH', 'Flying boats', 'boatsFly'],
    ['EVERYONEISPOOR', 'Cheap traffic', 'cheapTraffic'],
    ['EVERYONEISRICH', 'Sports car traffic', 'fastTraffic'],
    ['CHITTYCHITTYBANGBANG', 'Flying cars', 'carsFly'],
    ['JCNRUAD', 'Explode cars on impact', 'smashNBoom'],
    ['SPEEDFREAK', 'Nitro for all cars', 'allCarsNitro'],
    ['BUBBLECARS', 'Cars float on impact', 'carsFloatAway'],
    ['OUIQDMW', 'Drive-by weapon', 'driveby'],
    ['GHOSTTOWN', 'Reduced traffic', 'reducedTraffic'],
    ['FVTMNBZ', 'Country traffic & pedestrians', 'countryTraffic'],
    ['BMTPWHR', 'Recruit anyone with an AK', 'recruitAk'],
  ],
  'Gameplay': [
    ['SPEEDITUP', 'Faster gameplay', 'fasterGameplay'],
    ['SLOWITDOWN', 'Slower gameplay', 'slowerGameplay'],
    ['AJLOJYQY', 'Pedestrians fight each other', 'pedsAttackOther'],
    ['BAGOWPG', 'Bounty on CJ', 'bounty'],
    ['FOOOXFT', 'Armed pedestrians', 'everyoneArmed'],
    ['GOODBYECRUELWORLD', 'End CJ’s life', 'suicide'],
    ['BLUESUEDESHOES', 'Elvis everywhere', 'elvis'],
    ['BGLUAWML', 'Armed mobs attack CJ', 'villagePeople'],
    ['LIFESABEACH', 'Beach party', 'beachParty'],
    ['ONLYHOMIESALLOWED', 'Gang members everywhere', 'gangMembers'],
    ['BIFBUZZ', 'Gangs rule the streets', 'gangLand'],
    ['NINJATOWN', 'Ninja theme', 'ninja'],
    ['BEKKNQV', 'Attract admirers', 'loveConquersAll'],
    ['CJPHONEHOME', 'Huge bunny hop', 'hugeBunnyHop'],
    ['KANGAROO', 'Mega jump', 'megaJump'],
    ['STATEOFEMERGENCY', 'Riot mode', 'riot'],
    ['CRAZYTOWN', 'Funhouse theme', 'funhouse'],
    ['SJMAHPE', 'Recruit anyone with a pistol', 'recruitPistol'],
    ['ROCKETMAYHEM', 'Recruit anyone with rockets', 'rocketMayhem'],
  ],
  'Weather & time': [
    ['PLEASANTLYWARM', 'Sunny weather', 'sunnyWeather'],
    ['TOODAMNHOT', 'Very sunny weather', 'extraSunnyWeather'],
    ['ALNSFMZO', 'Overcast skies', 'cloudyWeather'],
    ['AUIFRVQS', 'Rain', 'rainyWeather'],
    ['CFVFGMJ', 'Fog', 'foggyWeather'],
    ['YSOHNUL', 'Faster clock', 'fasterClock'],
    ['NIGHTPROWLER', 'Always midnight', 'alwaysMidnight'],
    ['OFVIAC', 'Orange dusk', 'orangeSky'],
    ['SCOTTISHSUMMER', 'Thunderstorm', 'thunderstorm'],
    ['CWJXUOC', 'Sandstorm', 'sandstorm'],
  ],
};

export const cheatEntries:CheatEntry[]=Object.entries(catalogue).flatMap(([group,rows])=>
  rows.map(([code,effect,name])=>({
    code,effect,name,group,
    vehicle:group==='Spawn'&&name!=='jetpack'&&name!=='parachute',
    unavailable:!name||unavailable.has(name),
  }))
);
