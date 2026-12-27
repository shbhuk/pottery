// Glaze library data. Notes transcribed from the notebook; photos grouped by piece.
// "?" in text marks a word I could not read with confidence.
const GLAZES = {
 "Blue Rutile": [
  "Amaco",
  "PC-20"
 ],
 "Indigo Float": [
  "Amaco",
  "PC-23"
 ],
 "Iron Lustre": [
  "Amaco",
  "PC-33"
 ],
 "Light Sepia": [
  "Amaco",
  "PC-34"
 ],
 "Ironstone": [
  "Amaco",
  "PC-36"
 ],
 "Ancient Jasper": [
  "Amaco",
  "PC-53"
 ],
 "Chun Plum": [
  "Amaco",
  "PC-55"
 ],
 "Smokey Merlot": [
  "Amaco",
  "PC-57"
 ],
 "Deep Firebrick": [
  "Amaco",
  "PC-59"
 ],
 "Satin Oribe": [
  "Amaco",
  "PC-15"
 ],
 "June Bug": [
  "Amaco",
  "PC-10"
 ],
 "Textured Turquoise": [
  "Amaco",
  "PC-25"
 ],
 "Cobalt": [
  "Amaco Celadon",
  "C-20"
 ],
 "Jade": [
  "Amaco Celadon",
  "C-47"
 ],
 "Snow": [
  "Amaco Celadon",
  "C-10"
 ],
 "Acai Shino": [
  "Amaco Shino",
  "SH-22"
 ],
 "Blue Green Satin Matte": [
  "Amaco",
  "SM-29 Blue Green (Satin Matte)"
 ],
 "Stone Denim": [
  "Mayco",
  "SW-101"
 ],
 "Tiger's Eye": [
  "Mayco",
  "SW-112"
 ],
 "Smoke": [
  "Mayco",
  "SW-121"
 ],
 "Copper Float": [
  "Mayco",
  "SW-129"
 ],
 "Eggplant": [
  "Mayco",
  "SW-134"
 ],
 "Celadon Bloom": [
  "Mayco",
  "SW-150"
 ],
 "Shipwreck": [
  "Mayco",
  "SW-154"
 ],
 "Satin Patina": [
  "Mayco",
  "SW-164"
 ],
 "Raspberry Mist": [
  "Mayco",
  "SW-177"
 ],
 "Rainforest": [
  "Mayco",
  "SW-185"
 ],
 "Cenote": [
  "Mayco",
  "SW-189"
 ],
 "Green Jasper": [
  "Mayco",
  "SW-222"
 ],
 "Mood Ring": [
  "Mayco",
  "SW-229"
 ],
 "Dark Flux": [
  "Mayco",
  "SW-402"
 ],
 "Light Flux": [
  "Mayco",
  "Flux, code ?"
 ],
 "Speckled Blue Heaven": [
  "Mayco Stroke & Coat",
  "SP-245"
 ],
 "Larimar": [
  "Botz",
  ""
 ],
 "Sea Mist": [
  "Coyote",
  "MBG154 (incl. Mermaid Mist)"
 ],
 "Sequoia": [
  "KyMudworks",
  "KYM6-41"
 ],
 "Ember": [
  "KyMudworks",
  "KYM6-83"
 ],
 "Twilight Sky": [
  "KyMudworks",
  "KYM6-90"
 ],
 "Louisiana Bayou": [
  "Spectrum",
  "1451"
 ],
 "Tapenade": [
  "Spectrum",
  "1454"
 ],
 "Smokey Pearl": [
  "Coyote",
  "Fantasy line"
 ],
 "Grape": [
  "Not found",
  ""
 ],
 "Amber Celadon": [
  "Not found",
  ""
 ],
 "Lapis": [
  "KyMudworks",
  "Signature Series"
 ],
 "Hibiscus Matte": [
  "Not tracked",
  "You won't use it again"
 ],
 "Mulberry": [
  "Not found",
  ""
 ],
 "Matte Black": [
  "Mayco",
  "SW-140 Black Matte (probably)"
 ],
 "Dark Celadon": [
  "Unknown",
  ""
 ],
 "Clear": [
  "Clear",
  ""
 ],
 "Underglaze": [
  "Underglaze",
  ""
 ],
 "Wax": [
  "Wax",
  ""
 ],
 "Midnight Blue": [
  "Western",
  "4507 Midnight Blue Gloss (Midfire Stoneware)"
 ],
 "Seafoam": [
  "Amaco",
  "SM-24 (Satin Matte)"
 ],
 "Moss": [
  "Amaco",
  "SM-46 (Satin Matte)"
 ],
 "Satin Honey": [
  "KyMudworks",
  "KYM6-75"
 ],
 "Olive Float": [
  "Mayco",
  "Stoneware (code not confirmed)"
 ],
 "Blue Hydrangea": [
  "Mayco",
  "Stoneware (code not confirmed)"
 ],
 "Midnight Rain": [
  "Mayco",
  "SW-115"
 ],
 "Copper Wash": [
  "Oxide Wash",
  ""
 ],
 "Unglazed": [
  "Bare clay",
  ""
 ],
 "Cinnabar": [
  "Mayco",
  "SW-119"
 ]
};
const STUDIO = ["Smoke","Blue Rutile","Seafoam","Iron Lustre","Jade","Moss","Cobalt","Deep Firebrick","Indigo Float","Tiger's Eye","Copper Float","Stone Denim","Grape","Light Sepia","Smokey Merlot","Satin Honey","Ember","Olive Float","Ancient Jasper","Ironstone","Dark Flux","Blue Hydrangea","Smokey Pearl","Sea Mist","Amber Celadon","Cenote","Sequoia","Midnight Rain","Twilight Sky","Cinnabar"];
// aliases used in the notebook -> glaze name
const ALIAS = {"T.E.":"Tiger's Eye","TE":"Tiger's Eye","S.D.":"Stone Denim","SD":"Stone Denim","D.F.":"Dark Flux","Firebrick":"Deep Firebrick","Firebrick Red":"Deep Firebrick","Deep Firebrick Red":"Deep Firebrick","Deep Red":"Deep Firebrick","Merlot":"Smokey Merlot","A. Jasper":"Ancient Jasper","Stoned Denim":"Stone Denim","Black Matte":"Matte Black","Copper":"Copper Float","Acai Gloss Shino":"Acai Shino","Amaco Blue Green":"Blue Green Satin Matte","Mermaid Mist":"Sea Mist","Cenote v2":"Cenote"};

// Note entries. p = note page image, a = what the sketch shows, g = [area, text] pairs,
// c = clay, d = date written, v = verdict/lesson, q = question for you.

// Pieces from photos. ph = photo numbers (img/fN.jpg); m = matched note id;
// k = sure | likely | unsure; why = what the match rests on; q = question.
const PIECES = [
 {"no":1,"ph":[484],"t":"Bowls (3), pinched","ty":"Bowl","qty":3,"cl":"Buff","go":"Cenote, Satin Patina, Copper Float","gi":"Cenote, Satin Patina, Copper Float","n":"One glaze on each bowl.","d":"20230119225455183"},
 {"no":2,"ph":[1],"t":"Mugs (2)","ty":"Mug","qty":2,"go":"Copper Float, Satin Patina","gi":"Copper Float, Satin Patina","n":"One glaze on each mug."},
 {"no":3,"ph":[3],"t":"Brush stand, wavy","ty":"Brush stand","cl":"Buff","go":"Cenote","gi":"N/A"},
 {"no":4,"ph":[4],"t":"Tray, dimpled","ty":"Tray","cl":"Buff","go":"Copper Float next to Satin Patina","gi":"N/A"},
 {"no":5,"ph":[5],"t":"Mug, stripes","cl":"Buff","ty":"Mug","go":"Clear over (Black Underglaze next to Red Underglaze)","gi":"Clear"},
 {"no":6,"ph":[8],"t":"Cup, bark","ty":"Cup","cl":"Buff","go":"Shipwreck","gi":"Shipwreck"},
 {"no":7,"ph":[9],"t":"Mug","ty":"Mug","cl":"Buff","go":"Underglaze"},
 {"no":8,"ph":[10],"t":"Plate, square","ty":"Plate","how":"Sgraffito","go":"Clear over Underglaze","gi":"N/A"},
 {"no":9,"ph":[11,485],"t":"Fruit bowl, wavy rim","ty":"Fruit bowl"},
 {"no":10,"ph":[12,13],"t":"Fruit bowl, slotted","ty":"Fruit bowl","gi":"Cenote","go":"Raspberry Mist"},
 {"no":11,"ph":[14],"t":"Plate, small, square","ty":"Plate","go":"Cenote next to Shipwreck","gi":"N/A"},
 {"no":12,"ph":[15,476,477],"t":"Cup","ty":"Cup","go":"Shipwreck next to Copper Float","gi":"Shipwreck next to Copper Float"},
 {"no":13,"ph":[16,17],"t":"Bowl","how":"Sgraffito","ty":"Bowl","gi":"Shipwreck","go":"Blue Underglaze"},
 {"no":14,"ph":[18,483],"t":"Mug, bark, figure-8 handle","ty":"Mug","go":"Shipwreck next to Satin Patina","gi":"Shipwreck next to Satin Patina"},
 {"no":15,"ph":[19],"t":"Mug","ty":"Mug","go":"Copper Float","gi":"Copper Float"},
 {"no":16,"ph":[20],"t":"Plate, square","ty":"Plate","go":"Shipwreck","gi":"N/A"},
 {"no":17,"ph":[21],"t":"Plate, square","ty":"Plate","go":"Copper Float next to Shipwreck","gi":"N/A"},
 {"no":18,"ph":[22],"t":"Plate, square","ty":"Plate","go":"Cenote","gi":"N/A"},
 {"no":19,"ph":[23],"t":"Bowl","how":"Sgraffito","ty":"Bowl","gi":"Copper Float","go":"Clear over Blue Underglaze"},
 {"no":20,"ph":[24,479,480],"t":"Mug, stamped, spiral","ty":"Mug","gi":"Copper Float next to Shipwreck","go":"Copper Float next to Shipwreck"},
 {"no":21,"ph":[25],"t":"Bowl","ty":"Bowl","go":"Clear over Black Underglaze","gi":"Clear over Black Underglaze","how":"Sgraffito"},
 {"no":22,"ph":[26,478],"t":"Mug, stamped, geometric","ty":"Mug","go":"Cenote","gi":"Cenote"},
 {"no":23,"ph":[29,27,28],"t":"Mug, scratched","ty":"Mug","go":"Cenote next to Copper Float","gi":"Cenote next to Copper Float"},
 {"no":24,"ph":[30,31,32],"t":"Mug, crosshatch","ty":"Mug","go":"Deep Firebrick next to Stone Denim","gi":"Deep Firebrick next to Stone Denim"},
 {"no":25,"ph":[33,34],"t":"Mug, scratched","ty":"Mug","go":"Cenote (top), Rainforest (bottom)","gi":"Cenote (top), Rainforest (bottom)"},
 {"no":26,"ph":[35,481],"t":"Cup, grid","cl":"Buff","ty":"Cup","go":"Shipwreck","gi":"Shipwreck"},
 {"no":27,"ph":[36],"t":"Mug, grid","cl":"Terracotta","ty":"Mug"},
 {"no":28,"ph":[37,482],"t":"Mug","ty":"Mug","go":"Satin Patina over Cenote","gi":"Satin Patina over Cenote"},
 {"no":29,"ph":[38],"t":"Planter, tall","ty":"Planter","cl":"Terracotta","go":"Cenote (top half), Copper Float (bottom half)","gi":"Cenote (top half), Copper Float (bottom half)"},
 {"no":30,"ph":[39,486],"t":"Cozy-Cup, pinched","ty":"Cozy-Cup","cl":"Terracotta","go":"Raspberry Mist","gi":"Raspberry Mist"},
 {"no":31,"ph":[40],"t":"Cup","ty":"Cup","cl":"Terracotta","gi":"Satin Patina over Stone Denim","go":"Satin Patina over Stone Denim"},
 {"no":32,"ph":[41,472],"t":"Mug, crater, double-loop handle","cl":"Terracotta","ty":"Mug","gi":"Stone Denim","go":"Cenote"},
 {"no":33,"ph":[42,43],"t":"Mug","cl":"Terracotta","ty":"Mug","go":"Stone Denim (top), Indigo Float (bottom)","gi":"Indigo Float"},
 {"no":34,"ph":[44,473],"t":"Cozy-Cup, squiggles","cl":"Terracotta","ty":"Cozy-Cup","go":"Cenote","gi":"Cenote"},
 {"no":35,"ph":[45],"t":"Mug, stamped","cl":"Terracotta","ty":"Mug","go":"Cenote (top, handle), Clear over Red Underglaze (bottom)","gi":"Clear over Red Underglaze"},
 {"no":36,"ph":[46,49],"t":"Mug, crosshatch, diagonal","cl":"Terracotta","ty":"Mug","gi":"Indigo Float","go":"Indigo Float (crosshatch), Shipwreck (rest)"},
 {"no":37,"ph":[47,50],"t":"Mug, diagonal lines","cl":"Terracotta","ty":"Mug","gi":"Copper Float","go":"Shipwreck"},
 {"no":38,"ph":[48],"t":"Mug","cl":"Terracotta","ty":"Mug","gi":"Ancient Jasper","go":"Ancient Jasper (handle), Iron Lustre (body)"},
 {"no":39,"ph":[51],"t":"Planter, tall, grid","cl":"Terracotta","ty":"Planter","go":"Shipwreck","gi":"Shipwreck"},
 {"no":40,"ph":[52,487],"t":"Mug, square","cl":"Terracotta","ty":"Mug","go":"Cenote","gi":"Cenote"},
 {"no":41,"ph":[53],"t":"Cup, stamped, diamonds","cl":"Terracotta","ty":"Cup","gi":"Indigo Float","go":"Smokey Merlot"},
 {"no":42,"ph":[54,55,56],"t":"Mug, radiating lines","cl":"Terracotta","ty":"Mug","gi":"Indigo Float","go":"Indigo Float (rim), Shipwreck (rest)"},
 {"no":43,"ph":[57],"t":"Mug, small","ty":"Mug","gi":"Matte Black","go":"Matte Black + Celadon Bloom"},
 {"no":44,"ph":[58],"t":"Mug, dots","ty":"Mug","go":"Clear over Underglaze (splotches) over Black Underglaze","gi":"Clear over Black Underglaze"},
 {"no":45,"ph":[59],"t":"Plate, square, grid","how":"Underglaze + tape","ty":"Plate","go":"Clear over Underglaze","gi":"N/A"},
 {"no":46,"ph":[60],"t":"Cup","ty":"Cup","go":"Clear over Red + White + Blue Underglaze over Black","gi":"Clear over Black Underglaze"},
 {"no":47,"ph":[61],"t":"Mug, wedge","ty":"Mug","gi":"Matte Black","go":"Light Blue Underglaze (crosshatch), Clear (everything)"},
 {"no":48,"ph":[62,63],"t":"Mug, dots","cl":"B-mix","ty":"Mug","gi":"Matte Black","go":"Black Underglaze (dots), Clear (everything)"},
 {"no":49,"ph":[64],"t":"Mug, textured","ty":"Mug","gi":"Matte Black","go":"Tiger's Eye"},
 {"no":50,"ph":[72,74],"t":"Plates (2)","ty":"Plate","qty":2,"cl":"B-mix","go":"Matte Black","gi":"N/A"},
 {"no":51,"ph":[73],"t":"Plate, splatter","ty":"Plate","go":"Underglaze (splotches) over Black Underglaze","gi":"N/A"},
 {"no":52,"ph":[75],"t":"Mug, cutaway, stamped circles","cl":"B-mix","ty":"Mug","gi":"Stone Denim","go":"Stone Denim (rim), Indigo Float (body)"},
 {"no":53,"ph":[76],"t":"Cup, small","ty":"Cup","gi":"Indigo Float","go":"Indigo Float (rim), Iron Lustre (rest)"},
 {"no":54,"ph":[77,488],"t":"Mug, crosshatch","cl":"B-mix","ty":"Mug","go":"Stone Denim","gi":"Stone Denim"},
 {"no":55,"ph":[78,79],"t":"Mug, lines, square handle","ty":"Mug","gi":"Indigo Float","go":"Iron Lustre"},
 {"no":56,"ph":[80,81],"t":"Mug, crater, wide handle","ty":"Mug","go":"Tiger's Eye","gi":"Tiger's Eye"},
 {"no":57,"ph":[82,65],"t":"Mug, bark","ty":"Mug","gi":"Iron Lustre","go":"Deep Firebrick (handle), Iron Lustre (rim), Stone Denim (rest)"},
 {"no":58,"ph":[83,84],"t":"Mug, crater, double-loop handle","ty":"Mug","gi":"Deep Firebrick","go":"Deep Firebrick (rim), Iron Lustre 2x over Smokey Merlot 1x (rest)"},
 {"no":59,"ph":[85],"t":"Plate, scratched","ty":"Plate","go":"Tiger's Eye","gi":"N/A"},
 {"no":60,"ph":[86,87],"t":"Planter, crosshatch","ty":"Planter","go":"Stone Denim","gi":"Stone Denim"},
 {"no":61,"ph":[90,489,490],"t":"Mug, hourglass, wing handle","ty":"Mug","gi":"Copper Float next to Shipwreck","go":"Copper Float (rim), Shipwreck (body)"},
 {"no":62,"ph":[91],"t":"Mug, crater, double-loop handle","ty":"Mug","go":"Iron Lustre over Smokey Merlot","gi":"Iron Lustre over Smokey Merlot"},
 {"no":63,"ph":[88,66,89],"t":"Mug, waves, double-curl handle","ty":"Mug","gi":"Stone Denim","go":"Blue Rutile","d":"20241128120003000"},
 {"no":64,"ph":[92,93,492],"t":"Mug, crosshatch","ty":"Mug","gi":"Smokey Merlot","go":"Smoke (top), Deep Firebrick (rest)"},
 {"no":65,"ph":[94],"t":"Mug","ty":"Mug","go":"Cenote","gi":"Cenote"},
 {"no":66,"ph":[95,"u1"],"t":"Mug, X carving, curl handle","ty":"Mug","gi":"Cenote","go":"Deep Firebrick next to Ancient Jasper"},
 {"no":67,"ph":[96,97],"t":"Mug, small, tree","ty":"Mug","gi":"Tiger's Eye","go":"Smoke over Tiger's Eye (handle), Iron Lustre over Tiger's Eye (rest)"},
 {"no":68,"ph":[98],"t":"Plate, square, tree","how":"Sgraffito","ty":"Plate","gi":"N/A","go":"Clear over Black Underglaze"},
 {"no":69,"ph":[99,100],"t":"Mug, tree","ty":"Mug","gi":"Deep Firebrick","go":"Deep Firebrick (rim), Smoke (handle), Iron Lustre over Tiger's Eye (body)"},
 {"no":70,"ph":[101],"t":"Mug, textured","ty":"Mug","gi":"Iron Lustre over Smoke","go":"Iron Lustre (handle), Stone Denim (rest)"},
 {"no":71,"ph":[102],"t":"Mug, tree","ty":"Mug","gi":"Deep Firebrick","go":"Deep Firebrick (handle), Tiger's Eye (body)"},
 {"no":72,"ph":[103,491],"t":"Cup, cutaway, scratched","ty":"Cup","gi":"Iron Lustre","go":"Iron Lustre (rim), Tiger's Eye (body)"},
 {"no":73,"ph":[105,104],"t":"Mug, scratched","ty":"Mug","gi":"June Bug","go":"June Bug (handle)"},
 {"no":74,"ph":[106,107],"t":"Mug, lines","ty":"Mug","gi":"Deep Firebrick","go":"Sky over Black Underglaze, Goldenrod next to Deep Firebrick"},
 {"no":75,"ph":[108,109],"t":"Mug","ty":"Mug","gi":"Clear over Red Underglaze","go":"Clear over Blue Underglaze over Black Underglaze"},
 {"no":76,"ph":[112,113],"t":"Plate, round, tree","how":"Sgraffito","ty":"Plate","gi":"N/A","go":"Clear over Black Underglaze"},
 {"no":77,"ph":[114,115,116],"t":"Mug, tall","ty":"Mug","gi":"Matte Black","go":"Iron Lustre over Smokey Merlot"},
 {"no":78,"ph":[67,68],"t":"Mug, crater","ty":"Mug","go":"Deep Firebrick (handle), Stone Denim (top), Iron Lustre (bottom)","gi":"Stone Denim"},
 {"no":79,"ph":[117],"t":"Plates (2), tree","how":"Sgraffito","ty":"Plate","qty":2,"gi":"N/A","go":"Clear over Black Underglaze"},
 {"no":80,"ph":[118,119,120],"t":"Mug, dots, band","ty":"Mug","gi":"Cenote","go":"Amber Celadon (rim), Chun Plum (top), Ancient Jasper (bottom)"},
 {"no":81,"ph":[121],"t":"Spoon rests (3)","ty":"Spoon rest","qty":3,"go":"Green Jasper, Rainforest, Speckle","n":"One glaze on each spoon rest.","gi":"N/A"},
 {"no":82,"ph":[122],"t":"Plate, round, tree","how":"Sgraffito","ty":"Plate","cl":"B-mix","go":"Clear over Black Underglaze","gi":"N/A"},
 {"no":83,"ph":[123,471],"t":"Mug, crosshatch, wing handle","ty":"Mug","gi":"Cenote","go":"Iron Lustre (handle), Iron Lustre next to Blue Rutile (rest)"},
 {"no":84,"ph":[124],"t":"Ashtray","ty":"Ashtray","go":"Speckled Blue Heaven over Blue Underglaze","gi":"N/A"},
 {"no":85,"ph":[69,110,111],"t":"Plate, round, plaid","how":"Underglaze + tape","ty":"Plate","cl":"B-mix","gi":"N/A","go":"Clear over Underglaze"},
 {"no":86,"ph":[126,125,71],"t":"Mug, stripes","how":"Underglaze + tape","ty":"Mug","go":"Clear over Underglaze","gi":"Clear over Underglaze"},
 {"no":87,"ph":[127],"t":"Plates (2), stripes","how":"Underglaze + tape","ty":"Plate","qty":2,"gi":"N/A","go":"Clear over Underglaze"},
 {"no":88,"ph":[129,128],"t":"Mug, crosshatch, waves","ty":"Mug","go":"Tiger's Eye","gi":"Tiger's Eye"},
 {"no":89,"ph":[130],"t":"Cup, bark, nub","ty":"Cup","go":"Tiger's Eye over Iron Lustre (texture), Tiger's Eye (rest)","gi":"Tiger's Eye"},
 {"no":90,"ph":[131,132],"t":"Mug, cutaway, crater","ty":"Mug","gi":"Indigo Float","go":"Blue Rutile over Iron Lustre over Indigo Float","n":"Layer order assumed."},
 {"no":91,"ph":[133],"t":"Plate, tree","how":"Sgraffito","ty":"Plate","cl":"B-mix","gi":"N/A","go":"Clear over Black Underglaze"},
 {"no":92,"ph":[134],"t":"Plate, tree","how":"Sgraffito","ty":"Plate","cl":"B-mix","gi":"N/A","go":"Clear over Black Underglaze"},
 {"no":93,"ph":[135,136],"t":"Mug, pretzel handle","ty":"Mug","gi":"Celadon Bloom","go":"Deep Firebrick (handle), Blue Green Satin Matte over Cobalt over Iron Lustre (rest)","n":"Layer order assumed."},
 {"no":94,"ph":[137,138,139,140],"t":"Mug, hourglass, dots, sunburst","ty":"Mug","gi":"Celadon Bloom","go":"Celadon Bloom (rim), Smokey Merlot (handle), Ancient Jasper 2x over Blue Rutile (body)"},
 {"no":95,"ph":[141,142],"t":"Vase, pinched, tree","how":"Sgraffito","ty":"Vase","go":"Clear over Black Underglaze","gi":"Clear over Black Underglaze"},
 {"no":96,"ph":[143,144],"t":"Vase, twisted","cl":"B-mix","ty":"Vase","go":"Stone Denim","gi":"Stone Denim"},
 {"no":97,"ph":[145],"t":"Mug","ty":"Mug","go":"Tiger's Eye over Underglaze","n":"The underglaze streaked (failed), so it got a new layer of Tiger's Eye on top.","gi":"Tiger's Eye over Underglaze"},
 {"no":98,"ph":[146,147,148],"t":"Mug","ty":"Mug","gi":"Clear over Red Underglaze","go":"Indigo Float 2x over Deep Firebrick 2x"},
 {"no":99,"ph":[70,149,150,151],"t":"Mug, hourglass, cutaway, crater","ty":"Mug","go":"Iron Lustre 2x over Chun Plum 2x","gi":"Iron Lustre 2x over Chun Plum 2x"},
 {"no":100,"ph":[152],"t":"Mug, heart handle","ty":"Mug","gi":"Clear over Red Underglaze","go":"Clear over Red Underglaze (rim), Iron Lustre 2x over Smokey Merlot 2x (rest)"},
 {"no":101,"ph":[153,154,155],"t":"Mug, hourglass, bark","cl":"Terracotta","ty":"Mug","gi":"Ancient Jasper","go":"Ancient Jasper over Indigo Float"},
 {"no":102,"ph":[156,157,158],"t":"Mug, crater","ty":"Mug","go":"Clear over Copper Wash (rim), Stone Denim over Tiger's Eye (body)","gi":"Stone Denim over Tiger's Eye"},
 {"no":103,"ph":[159,160],"t":"Mug, tree, triangle handle","how":"Sgraffito","ty":"Mug","go":"Clear over Black Underglaze","gi":"Clear over Black Underglaze"},
 {"no":104,"ph":[161,162],"t":"Mug, tree, double handle","how":"Sgraffito","ty":"Mug","go":"Clear over Black Underglaze","gi":"Clear over Black Underglaze"},
 {"no":105,"ph":[163,164],"t":"Mug, tall, crater band","cl":"B-mix","ty":"Mug","go":"Stone Denim over Tiger's Eye","gi":"Stone Denim over Tiger's Eye"},
 {"no":106,"ph":[165,166],"t":"Mug, crater","ty":"Mug","gi":"Iron Lustre","go":"Iron Lustre over Smokey Merlot","how":"Glaze dabbed on"},
 {"no":107,"ph":[167,168,169],"t":"Mug, hourglass, bark","ty":"Mug","gi":"Sea Mist","go":"Blue Rutile"},
 {"no":108,"ph":[170,171],"t":"Mug, cutaway","ty":"Mug","gi":"Tiger's Eye","go":"Deep Firebrick (handle), Stone Denim over Tiger's Eye (rest)"},
 {"no":109,"ph":[172,173],"t":"Mug, hourglass, crosshatch","cl":"B-mix","ty":"Mug","gi":"Sea Mist","go":"Stone Denim"},
 {"no":110,"ph":[174,175],"t":"Toothbrush holder, square","cl":"B-mix","ty":"Toothbrush holder","go":"Stone Denim over Blue Rutile","gi":"Stone Denim over Blue Rutile"},
 {"no":111,"ph":[176],"t":"Plate, tree","how":"Sgraffito + inlay","ty":"Plate","cl":"B-mix","gi":"N/A","go":"Clear over Black + Red Underglaze"},
 {"no":112,"ph":[177],"t":"Plate, tree","cl":"B-mix","how":"Sgraffito","ty":"Plate","go":"Clear over Black + Red Underglaze","gi":"N/A"},
 {"no":113,"ph":[178,179],"t":"Plate, tree","how":"Sgraffito + inlay","ty":"Plate","cl":"B-mix","gi":"N/A","go":"Clear over Black + Blue Underglaze"},
 {"no":114,"ph":[181,180,182],"t":"Mug, sunburst, feather","cl":"B-mix","ty":"Mug","go":"Stone Denim over Tiger's Eye","gi":"Tiger's Eye"},
 {"no":115,"ph":[183,184],"t":"Mug, leaf","how":"Sgraffito","ty":"Mug","go":"Clear over Black Underglaze","gi":"Clear over Black Underglaze"},
 {"no":116,"ph":["c185",185],"t":"Test: Tile","ty":"Tile","go":"Tiger's Eye over Stone Denim","gi":"N/A"},
 {"no":117,"ph":[187],"t":"Plate, tree","how":"Sgraffito + inlay","ty":"Plate","cl":"B-mix","gi":"N/A","go":"Clear over Black + Red Underglaze"},
 {"no":118,"ph":[188,189,190],"t":"Mug, feather","ty":"Mug","gi":"Dark Flux over Smoke","go":"Satin Patina over Smoke"},
 {"no":119,"ph":[191,192],"t":"Mug, leaf","cl":"B-mix","ty":"Mug","gi":"Tiger's Eye","go":"Stone Denim over Tiger's Eye"},
 {"no":120,"ph":[193,194,186],"t":"Mug, panel","ty":"Mug","gi":"Tiger's Eye","go":"Tiger's Eye (handle), Blue Rutile (texture), Amaco Blue Green over Tiger's Eye (flat side)"},
 {"no":121,"ph":[195,196],"t":"Mug, small, crater","ty":"Mug","gi":"Dark Flux over Smoke","go":"Satin Patina over Smoke"},
 {"no":122,"ph":[197,198],"t":"Planter, pedestal","ty":"Planter","gi":"Stone Denim","go":"Satin Patina over Smoke (top half), Dark Flux over Smoke (bottom half)"},
 {"no":123,"ph":[199,200],"t":"Cozy-Cup, branches","how":"Sgraffito","ty":"Cozy-Cup","go":"Clear over Black Underglaze","gi":"Clear over Black Underglaze"},
 {"no":124,"ph":[201,202,203,204],"t":"Mug, cutaway, sunburst","ty":"Mug","gi":"Sea Mist","go":"Deep Firebrick (handle), Blue Rutile (rest), Ancient Jasper over Blue Rutile (texture)"},
 {"no":125,"ph":[205,206],"t":"Mug, textured","ty":"Mug","go":"Iron Lustre","gi":"Iron Lustre"},
 {"no":126,"ph":[208,209,207],"t":"Mug, radiating lines","cl":"B-mix","ty":"Mug","gi":"Matte Black","go":"Deep Firebrick (rest), Ancient Jasper (texture)"},
 {"no":127,"ph":[210,211,212,213,214],"t":"Cozy-Cup, veins","ty":"Cozy-Cup","gi":"Sea Mist","go":"Stone Denim over Tiger's Eye","cl":"B-mix"},
 {"no":128,"ph":[219,220,221],"t":"Mug, leaf, band","ty":"Mug","go":"Ember (handle, middle), Lapis (top, bottom)","gi":"Lapis","cl":"B-mix"},
 {"no":129,"ph":[222,223],"t":"Planter, wavy, branches","how":"Sgraffito","ty":"Planter","go":"Clear over Black Underglaze","gi":"Clear over Black Underglaze","cl":"B-mix"},
 {"no":130,"ph":[215,216,224,225],"t":"Mug, branches","how":"Sgraffito","ty":"Mug","cl":"Terracotta","go":"Clear over White Underglaze","gi":"Clear over White Underglaze"},
 {"no":131,"ph":[226,227,228],"t":"Mug, hourglass, scales","cl":"Terracotta","ty":"Mug","gi":"Mermaid Mist over Iron Lustre","go":"Blue Rutile over Iron Lustre"},
 {"no":132,"ph":[229,230],"t":"Mug, hourglass, tree","cl":"Terracotta","ty":"Mug","go":"Stone Denim over Tiger's Eye","gi":"Stone Denim"},
 {"no":133,"ph":[231,232],"t":"Mug, grass","ty":"Mug","cl":"B-mix","gi":"Sea Mist","go":"Satin Patina"},
 {"no":134,"ph":[234,235,236],"t":"Mug, scales","ty":"Mug","cl":"B-mix","go":"Tiger's Eye","gi":"Tiger's Eye"},
 {"no":135,"ph":[237,238,239],"t":"Mug, hourglass, double-loop handle","ty":"Mug","go":"Blue Rutile over Iron Lustre","gi":"Blue Rutile over Iron Lustre","cl":"Terracotta"},
 {"no":136,"ph":[240,241],"t":"Cup","cl":"Terracotta","ty":"Cup","go":"Louisiana Bayou","gi":"Louisiana Bayou"},
 {"no":137,"ph":[242,243],"t":"Mug, sunburst","cl":"Terracotta","ty":"Mug","go":"Stone Denim + Blue Rutile","gi":"Stone Denim"},
 {"no":138,"ph":[244,245],"t":"Mug, veins","cl":"Terracotta","how":"Sgraffito","ty":"Mug","go":"Clear over Red Underglaze","gi":"Clear over Red Underglaze"},
 {"no":139,"ph":[246,247,248],"t":"Mug","cl":"Terracotta","ty":"Mug","go":"Stone Denim over Tiger's Eye","gi":"Stone Denim"},
 {"no":140,"ph":[251,249,250,252],"t":"Mug, crater, fern","cl":"Terracotta","ty":"Mug","go":"Indigo Float + Blue Rutile + Sea Mist","gi":"Indigo Float"},
 {"no":141,"ph":[254,"c254"],"t":"Mug, bark, double-loop handle","cl":"Terracotta","ty":"Mug","gi":"Sea Mist","go":"Stone Denim + Blue Rutile"},
 {"no":142,"ph":[217,218],"t":"Paint palette","ty":"Paint palette","go":"Clear over Underglaze","gi":"N/A"},
 {"no":143,"ph":[255,256,257],"t":"Mug, heart rim, fern","cl":"Terracotta","ty":"Mug","gi":"Sea Mist","go":"Stone Denim over Tiger's Eye"},
 {"no":144,"ph":[260,258,259],"t":"Mug, fern, curl handle","ty":"Mug","gi":"Sea Mist","go":"Stone Denim over Tiger's Eye"},
 {"no":145,"ph":[261,262],"t":"Mug, hourglass, tall","cl":"Terracotta","ty":"Mug","go":"Stone Denim over Tiger's Eye","gi":"Stone Denim"},
 {"no":146,"ph":[263,470],"t":"Mug, stamped, flowers","cl":"Terracotta","ty":"Mug","go":"Stone Denim over Tiger's Eye","gi":"Stone Denim"},
 {"no":147,"ph":[265,264],"t":"Mug, circles","cl":"Terracotta","ty":"Mug","go":"Stone Denim over Tiger's Eye","gi":"Stone Denim"},
 {"no":148,"ph":[268,266,267],"t":"Planter, lugs","ty":"Planter","go":"Stone Denim over Tiger's Eye","gi":"Stone Denim","cl":"Terracotta"},
 {"no":149,"ph":[269,270],"t":"Vase, feather, wave","ty":"Vase","go":"Textured Turquoise over Iron Lustre","gi":"Iron Lustre"},
 {"no":150,"ph":[271],"t":"Plate, star","ty":"Plate","go":"Red Underglaze","gi":"N/A"},
 {"no":151,"ph":[273,274,272],"t":"Mug, crosshatch","cl":"Terracotta","ty":"Mug","gi":"Sea Mist","go":"Sea Mist (rim), Blue Rutile (body), Satin Oribe (handle, bottom)"},
 {"no":152,"ph":[277,278,279],"t":"Planter, leaf, cutaway","cl":"Terracotta","ty":"Planter","gi":"Sea Mist","go":"Satin Oribe"},
 {"no":153,"ph":[280,281,282,296,297],"t":"Mug, fern, ring handle","cl":"Terracotta","ty":"Mug","go":"Satin Oribe next to Sea Mist","gi":"Sea Mist"},
 {"no":154,"ph":[283,284],"t":"Mug","ty":"Mug","gi":"Snow","go":"Midnight Blue"},
 {"no":155,"ph":[285,286,287,276],"t":"Mug, tree","cl":"Terracotta","ty":"Mug","go":"Dark Celadon","gi":"Dark Celadon"},
 {"no":156,"ph":[288,289,290],"t":"Vase, twisted, feather","cl":"Terracotta","ty":"Vase","gi":"Sea Mist","go":"Larimar (Botz)"},
 {"no":157,"ph":[291,292,298,299,304,303],"t":"Mug, hourglass, feather, double-loop handle","ty":"Mug","gi":"Sea Mist","go":"Blue Rutile (top), Ancient Jasper (bottom), Iron Lustre (handle)"},
 {"no":158,"ph":[295,466,467,468],"t":"Mug, crater, twisted handle","cl":"Terracotta","ty":"Mug","go":"Stone Denim","gi":"Stone Denim"},
 {"no":159,"ph":[300,293,294],"t":"Mug","cl":"Terracotta","ty":"Mug","gi":"Sea Mist (dip)","go":"Eggplant (handle), Smoke over Light Flux (rest)"},
 {"no":160,"ph":[305,306,307],"t":"Mug, crater","cl":"B-mix","ty":"Mug","go":"Louisiana Bayou","gi":"Louisiana Bayou"},
 {"no":161,"ph":[308,310,309,301,302],"t":"Mug, carved, swirl handle","cl":"B-mix","ty":"Mug","go":"Smoke (handle, rim), Smoke over Dark Flux (carved panel), Acai Gloss Shino (foot)","gi":"Smoke"},
 {"no":162,"ph":["c312",312],"t":"Mug, figure-8 handle","ty":"Mug","gi":"Smokey Pearl","go":"Mood Ring"},
 {"no":163,"ph":[313],"t":"Mug, scales, feather","ty":"Mug","gi":"Tiger's Eye","go":"Iron Lustre and Blue Rutile"},
 {"no":164,"ph":[314,315],"t":"Mug, branches","cl":"Porcelain","how":"Sgraffito","ty":"Mug","go":"Clear over Teal Underglaze","gi":"Clear over Teal Underglaze"},
 {"no":165,"ph":[316,317],"t":"Mug, feather","cl":"Porcelain","ty":"Mug","gi":"Smokey Pearl","go":"Dark Flux over Mood Ring"},
 {"no":166,"ph":[318,319],"t":"Mug, blocks","cl":"Porcelain","how":"Underglaze + tape","ty":"Mug","go":"Clear over Underglaze","gi":"Clear over Underglaze"},
 {"no":167,"ph":[320,321,322,343,344,345,346],"t":"Mug, cutaway, feather","cl":"Porcelain","ty":"Mug","go":"Stone Denim","gi":"Stone Denim"},
 {"no":168,"ph":["m3",323,324,331,332],"t":"Mug","ty":"Mug","go":"Orange Underglaze (handle), Flame Red Underglaze (body), Clear (everything)","gi":"Clear over Teal Underglaze"},
 {"no":169,"ph":[325,326,327,328,329,330],"t":"Mug, scales","cl":"Porcelain","ty":"Mug","gi":"Smokey Pearl","go":"Blue Rutile (rim), Clear over Black Underglaze (rest), Stone Denim (base)"},
 {"no":170,"ph":[333,334,335],"t":"Planter","cl":"B-mix","ty":"Planter","go":"Cenote","gi":"Cenote"},
 {"no":171,"ph":[336,340,341,342],"t":"Mug, stripes, pretzel handle","cl":"Porcelain","how":"Underglaze + tape","ty":"Mug","go":"Clear over Underglaze, Unglazed","gi":"Clear over Underglaze"},
 {"no":172,"ph":[337,338,339],"t":"Mug, stripes","cl":"Porcelain","how":"Underglaze + tape","ty":"Mug","go":"Underglaze, Unglazed","gi":"Clear"},
 {"no":173,"ph":[347,348,349],"t":"Mug, fern","cl":"Porcelain","how":"Glaze dabbed on with a sponge","ty":"Mug","gi":"Smokey Pearl","go":"Blue Rutile (top), Iron Lustre (bottom), Unglazed"},
 {"no":174,"ph":[350,351,352,353],"t":"Mug, hourglass, feather","cl":"B-mix","ty":"Mug","gi":"Sea Mist","go":"Sea Mist (rim), Smoke (handle), Smokey Pearl (texture)"},
 {"no":175,"ph":[354,355,356,357,358],"t":"Mug, bands, veins","cl":"B-mix","how":"Sgraffito + inlay","ty":"Mug","go":"Black Underglaze (base), Red Underglaze (inlay)","gi":"Clear"},
 {"no":176,"ph":[364,365,366,360,361],"t":"Mug, feather","cl":"B-mix","ty":"Mug","gi":"Ancient Jasper over Blue Rutile 3x","go":"Dark Flux over Smoke (handle), Ancient Jasper over Blue Rutile 3x (rest)"},
 {"no":177,"ph":[368,369,370,367,359],"t":"Mug, pinched, crater, cutaway","cl":"B-mix","ty":"Mug","go":"Stone Denim over Tiger's Eye","gi":"Stone Denim"},
 {"no":178,"ph":[371,372,373,374,362,363],"t":"Cup, tall, feather","cl":"B-mix","ty":"Cup","gi":"Smokey Pearl","go":"Dark Flux over Mood Ring (texture), Mood Ring (rest)"},
 {"no":179,"ph":[375,376],"t":"Mug, blocks","cl":"Porcelain","how":"Underglaze + tape","ty":"Mug","go":"Clear over (Black Underglaze next to Flame Red Underglaze)","gi":"Clear over (Black Underglaze next to Flame Red Underglaze)"},
 {"no":180,"ph":[377,378,379,380],"t":"Mug, feather","ty":"Mug","gi":"Cenote","go":"Iron Lustre","how":"Glaze dabbed on"},
 {"no":181,"ph":[383,384,"m4",385],"t":"Mug, blocks","cl":"Porcelain","how":"Underglaze + tape","ty":"Mug","go":"Clear over (Teal Underglaze next to Black Underglaze next to Red Underglaze), Unglazed","gi":"Clear over (Teal Underglaze next to Black Underglaze next to Red Underglaze)"},
 {"no":182,"ph":[388,389,390],"t":"Mug, grid","cl":"Porcelain","n":"Cracked","how":"Underglaze + tape","ty":"Mug","go":"Clear over (Black Underglaze next to Red Underglaze)","gi":"Clear over (Black Underglaze next to Red Underglaze)"},
 {"no":183,"ph":[474,475],"t":"Mug, geometric","cl":"Porcelain","how":"Underglaze + tape","ty":"Mug","go":"Clear over Underglaze","gi":"Clear over Underglaze","d":"20261014130446802"},
 {"no":184,"ph":[394,395],"t":"Test: Cup","ty":"Cup","go":"Sequoia","gi":"Sequoia"},
 {"no":185,"ph":[396,397,398,412,413,414],"t":"Mug, feather","cl":"B-mix","ty":"Mug","gi":"Smokey Pearl","go":"Mood Ring over Dark Flux"},
 {"no":186,"ph":[400,399,418,415,416,417],"t":"Cozy-Cup, ripples","cl":"B-mix","ty":"Cozy-Cup","gi":"Sea Mist","go":"Stone Denim"},
 {"no":187,"ph":[401,402,403,408,411],"t":"Mug, hourglass, feather","cl":"B-mix","ty":"Mug","go":"Dark Flux over Smoke, Dark Flux over Copper Float","gi":"Copper Float"},
 {"no":188,"ph":[406,405,407,381,382],"t":"Mug, blocks","cl":"Porcelain","how":"Underglaze + tape","ty":"Mug","go":"Clear over Underglaze, Unglazed","gi":"Clear over Underglaze"},
 {"no":189,"ph":[419,420,421,422,423],"t":"Mug, feather","cl":"B-mix","ty":"Mug","go":"Blue Rutile over Smokey Merlot over Dark Flux","gi":"Smokey Merlot"},
 {"no":190,"ph":[430,431],"t":"Mug, feather","cl":"B-mix","ty":"Mug","gi":"Sea Mist","go":"Lapis over Sea Mist"},
 {"no":191,"ph":[432,433,434,435,438,439],"t":"Mug, feather","how":"Kurinuki","cl":"B-mix","ty":"Mug","go":"Smokey Merlot over Blue Rutile over Dark Flux","gi":"Blue Rutile"},
 {"no":192,"ph":["m1",436,437,427,428,429,424,425,426],"t":"Mug, sunburst, feather","cl":"B-mix","ty":"Mug","gi":"Tiger's Eye","go":"Smoke over Dark Flux (texture), Smokey Pearl (flat areas)"},
 {"no":193,"ph":["m5","m6",440,441,442],"t":"Mug, branches","cl":"Porcelain","how":"Sgraffito","ty":"Mug","go":"Black + Red Underglaze","gi":"Clear"},
 {"no":194,"ph":[443,444],"t":"Mug, stripes","cl":"Porcelain","how":"Underglaze + tape","ty":"Mug","go":"Clear over Underglaze, Unglazed","gi":"Clear over Underglaze"},
 {"no":195,"ph":["m2",445,450],"t":"Mug, leaf veins","cl":"B-mix","ty":"Mug","gi":"Sequoia","go":"Tiger's Eye"},
 {"no":196,"ph":[446,447],"t":"Mug, fern","cl":"Porcelain","ty":"Mug","gi":"Smokey Pearl","go":"Blue Rutile (top), Iron Lustre (bottom)","how":"Glaze dabbed on"},
 {"no":197,"ph":[448,449],"t":"Mug, crater","cl":"B-mix","how":"Kurinuki","ty":"Mug","go":"Dark Flux over Blue Rutile over Smokey Merlot","gi":"Smokey Merlot"},
 {"no":198,"ph":["m7",451,452,453,454,455,456,457],"t":"Mug, carved","cl":"Porcelain","ty":"Mug","gi":"Cobalt","go":"Cobalt (rim, handle), Sea Mist (everything)","n":"Dipped in Sea Mist again after firing because the holes didn't fill."},
 {"no":199,"ph":[469],"t":"Test: Mug, fluted","ty":"Mug","go":"Sea Mist over Cobalt","gi":"Sea Mist over Cobalt"},
 {"no":200,"ph":[458,459,460],"t":"Mug, dimpled","cl":"Porcelain","ty":"Mug","gi":"Sequoia","go":"Smokey Pearl (flat areas), Smoke over Dark Flux (texture)"},
 {"no":201,"ph":[461,462],"t":"Platter with cup","cl":"Porcelain","ty":"Platter","go":"Iron Lustre (border), Ember (cup), Blue Rutile (plate)","gi":"N/A"},
 {"no":202,"ph":[463,464,465],"t":"Mug, carved","cl":"Porcelain","ty":"Mug","go":"Deep Firebrick (handle), Iron Lustre (bottom), Unglazed","gi":"Ancient Jasper"},
 {"no":203,"ph":[493,494],"t":"Test: Bowl, lines","ty":"Bowl","gi":"Sea Mist over Iron Lustre","cl":"Buff","go":"Unglazed"},
 {"no":204,"ph":[495,496],"t":"Test: Bowl, lace","ty":"Bowl","gi":"Twilight Sky over Smokey Merlot","cl":"Buff","go":"Unglazed"},
 {"no":205,"ph":[497,498],"t":"Test: Mug","ty":"Mug","go":"Twilight Sky over Indigo Float","cl":"Buff","gi":"Indigo Float"},
 {"no":206,"ph":[499,500],"t":"Test: Vase","ty":"Vase","cl":"B-mix","gi":"Indigo Float over Jade","go":"Indigo Float over Jade"},
 {"no":207,"ph":[501,502,503],"t":"Mug, feather","ty":"Mug","cl":"Porcelain","gi":"Sea Mist","go":"Indigo Float over Dark Flux (texture), Indigo Float (rest), Unglazed"},
 {"no":208,"ph":[504,505,506],"t":"Mug, sunburst","ty":"Mug","cl":"Porcelain","gi":"Cobalt","go":"Cobalt (handle), Grape (half), Unglazed"},
 {"no":209,"ph":[507],"t":"Test: Cup","ty":"Cup","cl":"Buff","go":"Cenote over Smoke","gi":"Cenote over Smoke"}
];

const PHOTO_T = {"1":"20230207120001000","2":"20230119225455183","3":"20230307235147499","4":"20230307235410698","5":"20230307235453481","6":"20230307235509501","7":"20230307235516689","8":"20230307235534949","9":"20230307235547924","10":"20230525113804698","11":"20230707010520632","12":"20230707010619642","13":"20230707010626585","14":"20230714004907264","15":"20230714004957051","16":"20230811004949503","17":"20230811004955502","18":"20230811005018316","19":"20230907231337374","20":"20230907231350195","21":"20230907231402837","22":"20230907231412236","23":"20230913174833787","24":"20230915010518734","25":"20231027005437809","26":"20231110005846245","27":"20231110005939563","28":"20231110005951516","29":"20231110010000763","30":"20231110010015324","31":"20231110010022468","32":"20231110010035552","33":"20231117013338210","34":"20231117013348484","35":"20231117013404764","36":"20231117013414340","37":"20240225163336269","38":"20240225163458854","39":"20240225163545024","40":"20240225163605354","41":"20240322004551956","42":"20240322004612955","43":"20240322004619984","44":"20240322004631023","45":"20240329005601473","46":"20240410212243992","47":"20240410212318541","48":"20240410212341051","49":"20240410212422511","50":"20240417115908514","51":"20240421174220142","52":"20240421174247395","53":"20240421174302786","54":"20240421174313961","55":"20240421174320191","56":"20240421174331999","57":"20240907171207810","58":"20240907171255321","59":"20240914202401492","60":"20241004004711466","61":"20241004004721035","62":"20241004004736471","63":"20241004004803240","64":"20241004004820545","65":"20241126120000000","66":"20241128120003000","67":"20250327120000000","68":"20250327120001000","69":"20250608120005000","70":"20250831120018000","71":"20250924120002000","72":"20241004004834615","73":"20241004004848919","74":"20241004004858843","75":"20241020215917719","76":"20241020220005699","77":"20241020220020759","78":"20241020220036091","79":"20241020220042057","80":"20241020220058293","81":"20241020220106152","82":"20241110005947146","83":"20241110010006622","84":"20241110010019174","85":"20241110010040677","86":"20241120014240888","87":"20241120014245240","88":"20241120014256687","89":"20241120014303158","90":"20241120014315778","91":"20241120014339579","92":"20241216025944057","93":"20241216025954166","94":"20241216030006388","95":"20241216030025246","96":"20250103015126845","97":"20250103015133086","98":"20250110014926282","99":"20250117014617504","100":"20250117014625238","101":"20250117014635988","102":"20250127002359255","103":"20250201143615276","104":"20250201143653179","105":"20250201143703463","106":"20250214015659789","107":"20250214015706231","108":"20250214015715700","109":"20250214015721850","110":"20250214015730450","111":"20250214015736185","112":"20250228015420678","113":"20250228015423884","114":"20250228015435640","115":"20250228015442736","116":"20250228015449021","117":"20250411011002258","118":"20250417222941570","119":"20250417222948927","120":"20250417222953217","121":"20250418005555297","122":"20250509004425281","123":"20250509004446638","124":"20250509004454174","125":"20250621190015014","126":"20250621190023223","127":"20250627224446431","128":"20250706191245655","129":"20250706191251547","130":"20250706191312892","131":"20250727154438954","132":"20250727154451879","133":"20250727184319729","134":"20250727184329557","135":"20250803180612991","136":"20250803180619091","137":"20250806223101656","138":"20250806223118868","139":"20250806223122227","140":"20250806223127898","141":"20250806223236326","142":"20250806223245206","143":"20250810215903043","144":"20250810215910655","145":"20250812151647333","146":"20250830222852737","147":"20250830222900479","148":"20250830222903154","149":"20250831145630432","150":"20250831145640771","151":"20250831145644805","152":"20250831145707533","153":"20250831145719671","154":"20250831145722159","155":"20250831145726612","156":"20250831145737848","157":"20250831145746419","158":"20250831145806371","159":"20250831145821225","160":"20250831145827290","161":"20250918235425491","162":"20250918235429649","163":"20250918235433676","164":"20250918235437019","165":"20251011132924741","166":"20251011132934557","167":"20251011133027096","168":"20251011133029153","169":"20251011133035317","170":"20251029213009362","171":"20251029213014399","172":"20251029213028608","173":"20251029213038445","174":"20251029213050152","175":"20251029213054406","176":"20251029213102609","177":"20251029213112592","178":"20251105224532868","179":"20251105224533749","180":"20251110233538339","181":"20251110233549302","182":"20251110233556048","183":"20251110233603031","184":"20251110233606665","185":"20251117221259513","186":"20251117221344830","187":"20251117235316432","188":"20251117235327692","189":"20251117235330872","190":"20251117235335386","191":"20251117235340959","192":"20251117235346402","193":"20251117235351591","194":"20251117235355278","195":"20251126152911348","196":"20251126152921828","197":"20251126152940066","198":"20251126152955513","199":"20251129184850923","200":"20251129184855457","201":"20251203033002312","202":"20251203033005436","203":"20251203033009150","204":"20251203033012887","205":"20251208235816262","206":"20251208235823281","207":"20251208235850446","208":"20251208235852574","209":"20251208235857539","210":"20251217223132936","211":"20251217223135173","212":"20251217223139456","213":"20251217223150823","214":"20251217223152748","215":"20251220120011000","216":"20260111120006000","217":"20260302120010000","218":"20260302120013000","219":"20251218004424163","220":"20251218004430163","221":"20251218004432835","222":"20251218004511427","223":"20251218004515894","224":"20260108000122761","225":"20260108000129653","226":"20260108000136464","227":"20260108000141137","228":"20260108000144922","229":"20260108000152780","230":"20260108000203677","231":"20260108000212208","232":"20260108000225667","233":"20260115225919027","234":"20260116003338713","235":"20260116003341638","236":"20260116003343729","237":"20260116003350887","238":"20260116003354733","239":"20260116003359089","240":"20260201190645015","241":"20260201190652003","242":"20260201190658622","243":"20260201190707611","244":"20260201190713011","245":"20260201190716261","246":"20260201190721605","247":"20260201190725548","248":"20260201190736637","249":"20260209165109921","250":"20260209165113675","251":"20260209165116027","252":"20260209165117589","253":"20260212221252309","254":"20260212221303388","255":"20260308215001964","256":"20260308215004820","257":"20260308215021380","258":"20260308215038492","259":"20260308215041273","260":"20260308215047684","261":"20260405184626168","262":"20260405184629391","263":"20260405184634669","264":"20260405184648849","265":"20260405184652011","266":"20260405184657784","267":"20260405184701383","268":"20260408165628003","269":"20260408214733291","270":"20260408214737815","271":"20260408214741860","272":"20260415213106317","273":"20260415213109476","274":"20260415213111674","275":"20260415213117505","276":"20260415213120787","277":"20260426171752539","278":"20260426171756653","279":"20260426171759034","280":"20260426171804085","281":"20260426171806393","282":"20260426171809126","283":"20260426171813888","284":"20260426171816403","285":"20260426171821103","286":"20260426171822596","287":"20260426171825127","288":"20260503232608900","289":"20260503232616075","290":"20260503232623904","291":"20260517162601102","292":"20260517162602230","293":"20260517162611689","294":"20260517162616952","295":"20260517162622696","296":"20260520230034296","297":"20260520230042145","298":"20260520230058691","299":"20260520230109338","300":"20260520230117976","301":"20260531142116012","302":"20260531142117876","303":"20260602141517073","304":"20260602141521478","305":"20260602141532033","306":"20260602141540970","307":"20260602141547237","308":"20260602141553152","309":"20260602141558800","310":"20260602141619849","311":"20260614151033395","312":"20260614151115691","313":"20260617155140791","314":"20260628214650050","315":"20260628214701882","316":"20260628214709216","317":"20260628214720494","318":"20260704030916505","319":"20260704030923427","320":"20260704185458522","321":"20260704185501336","322":"20260704185503455","323":"20260709213753247","324":"20260709213758160","325":"20260709213806970","326":"20260709213810360","327":"20260709213906324","328":"20260709214520041","329":"20260709214522767","330":"20260709214527688","331":"20260709214533924","332":"20260709214539769","333":"20260709214544651","334":"20260709214547975","335":"20260709214550534","336":"20260801185401928","337":"20260803183805278","338":"20260803183818535","339":"20260803183820812","340":"20260803183825911","341":"20260803183828680","342":"20260803183832318","343":"20260808135935343","344":"20260808135939572","345":"20260808135944428","346":"20260808135947051","347":"20260808165607573","348":"20260808165611156","349":"20260808165615874","350":"20260822203643948","351":"20260826164024360","352":"20260826164030228","353":"20260826164035835","354":"20260826164043889","355":"20260826164049161","356":"20260826164055810","357":"20260826164105002","358":"20260826164117689","359":"20260901213108301","360":"20260901213117799","361":"20260901213121452","362":"20260901213143785","363":"20260901213145459","364":"20260901221143677","365":"20260901221146683","366":"20260901221152482","367":"20260901221200519","368":"20260901221202488","369":"20260901221209724","370":"20260901221215142","371":"20260901221222825","372":"20260901221225349","373":"20260901221226936","374":"20260901221229480","375":"20260906152327659","376":"20260906152331067","377":"20260920155624867","378":"20260920155628206","379":"20260920155634675","380":"20260920155636641","381":"20261002225131291","382":"20261002225133906","383":"20261002230425375","384":"20261002230427204","385":"20261002230432555","386":"20261002230441812","387":"20261002230447220","388":"20261014130358284","389":"20261014130402896","390":"20261014130407775","391":"20261014130446802","392":"20261014130454552","393":"20261014130504729","394":"20261016001847292","395":"20261016001849168","396":"20261022213614654","397":"20261022213618623","398":"20261022213620163","399":"20261022213626192","400":"20261022213628568","401":"20261022213634067","402":"20261022213636121","403":"20261022213638535","404":"20261022231117161","405":"20261022231118910","406":"20261022231122592","407":"20261022231125552","408":"20261027130713174","409":"20261027130803650","410":"20261027130841678","411":"20261027130857586","412":"20261027130921880","413":"20261027130930099","414":"20261027130935951","415":"20261027130948428","416":"20261027130953674","417":"20261027131015587","418":"20261027131022001","419":"20261031180745360","420":"20261031180751759","421":"20261031180800981","422":"20261031180801889","423":"20261031180805726","424":"20261031180817134","425":"20261031180833026","426":"20261031180846842","427":"20261031180856064","428":"20261031180914414","429":"20261031180919906","430":"20261111234641046","431":"20261111234700512","432":"20261111234717269","433":"20261111234727360","434":"20261111234732447","435":"20261116235024755","436":"20261117143412187","437":"20261117143414829","438":"20261122155418147","439":"20261122155422182","440":"20261122155430075","441":"20261122155436913","442":"20261122155440910","443":"20261122155456603","444":"20261122155504895","445":"20261122155528193","446":"20261122155540586","447":"20261122155545506","448":"20261122155601428","449":"20261122155609410","450":"20261122162454948","451":"20261126190337387","452":"20261126190339753","453":"20261130224849940","454":"20261130224851703","455":"20261216204119230","456":"20261216204124968","457":"20261216204129856","458":"20261216204136963","459":"20261216204144683","460":"20261216204146949","461":"20261219172259346","462":"20261219172301392","463":"20261219172312953","464":"20261219172314782","465":"20261219172331134","466":"20260602141633048","467":"20260602141648898","468":"20260602141654705","469":"20261206152334047","470":"20260405184637533","471":"20250509004435959","472":"20240322004603862","473":"20240322004636258","474":"20261223165236000","475":"20261223165255000","483":"20230810205026353","484":"20230126180544472","493":"20261225170132000","494":"20261225170141000","495":"20261225170215000","496":"20261225170221000","497":"20261225170326000","498":"20261225170335000","499":"20261225170411000","500":"20261225170420000","501":"20261225170530000","502":"20261225170539000","503":"20261225170549000","504":"20261225171900000","505":"20261225171901000","506":"20261225171902000","507":"20261225175422000"};
