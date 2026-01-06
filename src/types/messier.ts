export type MessierType =
  | "Dwarf elliptical galaxy"
  | "Double Star"
  | "Star Cloud"
  | "Group/Asterism"
  | "Spiral Galaxy"
  | "Elliptical Galaxy"
  | "Lenticular (S0) Galaxy"
  | "Irregular Galaxy"
  | "Galaxy"
  | "Nebula"
  | "Cluster"
  | "Globular Cluster"
  | "Open Cluster"
  | "Planetary Nebula"
  | "Diffuse Nebula"
  | "Supernova Remnant"
  | "星云"
  | "星系"
  | "星团"
  | "球状星团"
  | "疏散星团"
  | "行星状星云"
  | "弥漫星云"
  | "超新星遗迹";

export type Season = "Spring" | "Summer" | "Autumn" | "Winter" | "春季" | "夏季" | "秋季" | "冬季";

export type Constellation =
  | "Andromeda" | "Antlia" | "Aquarius" | "Aquila" | "Ara" | "Auriga" | "Caelum" | "Canes Venatici"
  | "Canis Major" | "Canis Minor" | "Capricornus" | "Cassiopeia" | "Centaurus" | "Cepheus" | "Cetus"
  | "Chamaeleon" | "Circinus" | "Columba" | "Coma Berenices" | "Corona Australis" | "Corona Borealis"
  | "Corvus" | "Crater" | "Crux" | "Cygnus" | "Delphinus" | "Dorado" | "Draco" | "Equuleus"
  | "Eridanus" | "Fornax" | "Gemini" | "Grus" | "Hercules" | "Horologium" | "Hydra" | "Hydrus"
  | "Indus" | "Lacerta" | "Leo" | "Leo Minor" | "Lepus" | "Libra" | "Lupus" | "Lynx" | "Lyra"
  | "Mensa" | "Microscopium" | "Monoceros" | "Musca" | "Norma" | "Octans" | "Ophiuchus" | "Orion"
  | "Pavo" | "Pegasus" | "Perseus" | "Phoenix" | "Pictor" | "Pisces" | "Piscis Austrinus" | "Puppis"
  | "Pyxis" | "Reticulum" | "Sagitta" | "Sagittarius" | "Scorpius" | "Sculptor" | "Scutum" | "Serpens"
  | "Sextans" | "Taurus" | "Telescopium" | "Triangulum" | "Triangulum Australe" | "Tucana" | "Ursa Major"
  | "Ursa Minor" | "Vela" | "Virgo" | "Volans" | "Vulpecula" | "Cancer"
  | "仙女座" | "唧筒座" | "水瓶座" | "天鹰座" | "天坛座" | "御夫座" | "雕具座" | "猎犬座"
  | "大犬座" | "小犬座" | "摩羯座" | "仙后座" | "半人马座" | "仙王座" | "鲸鱼座" | "蝘蜓座"
  | "圆规座" | "天鸽座" | "后发座" | "南冕座" | "北冕座" | "乌鸦座" | "巨爵座" | "南十字座"
  | "天鹅座" | "海豚座" | "剑鱼座" | "天龙座" | "小马座" | "波江座" | "天炉座" | "双子座"
  | "天鹤座" | "武仙座" | "时钟座" | "长蛇座" | "水蛇座" | "印第安座" | "蝎虎座" | "狮子座"
  | "小狮座" | "天兔座" | "天秤座" | "豺狼座" | "天猫座" | "天琴座" | "山案座" | "显微镜座"
  | "麒麟座" | "苍蝇座" | "矩尺座" | "南极座" | "蛇夫座" | "猎户座" | "孔雀座" | "飞马座"
  | "英仙座" | "凤凰座" | "绘架座" | "双鱼座" | "南鱼座" | "船尾座" | "罗盘座" | "网罟座"
  | "天箭座" | "人马座" | "天蝎座" | "玉夫座" | "盾牌座" | "巨蛇座" | "六分仪座" | "金牛座"
  | "望远镜座" | "三角座" | "南三角座" | "杜鹃座" | "大熊座" | "小熊座" | "船帆座" | "室女座"
  | "飞鱼座" | "狐狸座" | "巨蟹座";

export interface MessierObject {
  id: number;
  ngc: string;
  name: string;
  type: MessierType;
  constellation: Constellation;
  rightAscension: string;
  declination: string;
  magnitude: number;
  distance: string;
  size: string;
  season: Season;
  discoveryYear: number | string;
  description: string;
  bestObservationConditions: string;
  difficulty: number;
  imageUrl?: string;
}
