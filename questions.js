// Five comma-separated tiers per prompt, worth 5 through 25. Use | for aliases.
const bank=[
  [
    "Name a cocktail made with gin.",
    "Gin and Tonic|G&T|Gin tonic,Martini|Dry Martini,Negroni,Tom Collins,Gin Fizz",
    "Gimlet,Aviation,French 75|French seventy five,Long Island Iced Tea|Long Island,Dirty Martini,Bramble,Gin Sour,Gibson,Gin Basil Smash,Pink Gin,Greyhound,John Collins",
    "Singapore Sling,Bee’s Knees,White Lady|Delilah,Last Word,Clover Club|Clover Club Cocktail,Vesper|Vesper Martini,Pink Lady,Gin Rickey,Bronx,Southside Fizz,Breakfast Martini,White Negroni,Pink Gin and Tonic,London Mule|Gin Gin Mule,Eastside,Red Snapper",
    "Ramos Gin Fizz|Ramos Fizz,Corpse Reviver No 2|Corpse Reviver 2,Southside,Floradora,Martinez,Hanky Panky,Bijou,Salty Dog,Suffering Bastard,Angel Face,Paradise,Tuxedo,Queens,Casino,Alexander,Gin Sling,Water Lily,Monkey Gland,Army and Navy,20th Century|Twentieth Century,Pegu Club,Saturn,Silver Fizz,London Calling,Cloister,Cooperstown|Cooperstown Cocktail,Damn the Weather,Gin Pahit,Old Etonian,Barbary Coast,Takumis Aviation,Blackthorn,Bloody Margaret,Lorraine,Fluffy Duck,My Fair Lady,Wolfram,Royal Arrival",
    "Tuxedo No 2|Tuxedo 2"
  ],
  [
    "Name a country that produces whisky.",
    "Scotland|UK|United Kingdom,Ireland|Republic of Ireland,United States|USA|US|America|United States of America",
    "Japan,Canada,India,England,Wales,Northern Ireland",
    "Australia,France,Germany,Taiwan,Sweden,New Zealand,China,Spain,South Africa",
    "Israel,Denmark,Finland,Norway,Italy,Mexico,Switzerland,Netherlands|Holland,Austria,Belgium,Brazil,Argentina,South Korea|Korea,Iceland,Liechtenstein,Poland,Czechia|Czech Republic,Thailand,Uruguay,Peru,Portugal,Slovenia,Hungary,Estonia,Latvia,Singapore,Slovakia,Chile,Indonesia,Malaysia",
    "Bhutan"
  ],
  [
    "Name a drinking game other than beer pong.",
    "Flip Cup,Kings Cup|Kings|Ring of Fire|Circle of Death,Never Have I Ever",
    "Quarters,Drunk Jenga|Jenga,Rage Cage|Slap Cup|Stack Cup|Boom Cup,Power Hour,Truth or Dare,Spin the Bottle,True American,Drunk Uno,Beer Mile,Drunk Mario Kart|Beerio Kart,Drunk Twister",
    "Ride the Bus,Beer Die|Beer Dice,Most Likely To,Thunderstruck,Chandelier,Waterfall,Beer Ball,Pub Golf,Presidents and Assholes|President|Asshole|Scum,Boat Race,Dizzy Bat,Liars Dice,Horse Race,Beer Checkers,Wizard Staff,Fingers",
    "Edward Fortyhands|Edward 40 Hands,Cheers to the Governor|21,Medusa,Fuzzy Duck,Buffalo,Baseball,Civil War,Around the World,Hi Bob,Beer Can Pyramid,Sevens Elevens and Doubles|7 11 Doubles,Ship Captain and Crew,Goon of Fortune,Spoof,Whales Tales|Wales Tails,Kinito,Mexico,Three Man,Irish Poker,Paranoia,Flip Sip or Strip,Arrogance,Drunk Waiter,Pyramid,Thumper,Biscuit,Kottabos,Matchbox,Up Jenkins,Toepen,Zoom Schwartz Profigliano,Kastenlauf,Bartok,Pass Out,Schlafmutze,Patruni e Sutta,Quodlibet",
    "Jiuling"
  ],
  [
    "Name a beer brand that started outside the US.",
    "Corona|Corona Extra,Guinness|Guinness Draught|Guinness Extra Stout,Heineken,Modelo|Modelo Especial,Stella Artois|Stella",
    "Dos Equis,Peroni|Peroni Nastro Azzurro|Nastro Azzurro,Asahi|Asahi Super Dry,Sapporo,Carlsberg,Becks,Red Stripe,Tecate,Labatt|Labatt Blue,Molson|Molson Canadian,Pacifico,Corona Light,Corona Premier,Heineken Light,Heineken 0.0,Modelo Oro,Corona Familiar,Harp|Harp Lager",
    "Kirin,Tsingtao,Tiger,San Miguel,Hoegaarden,Newcastle Brown Ale|Newcastle,Amstel,Negra Modelo|Modelo Negra,Fosters,Sol,Pilsner Urquell,Birra Moretti,Heineken Silver,Smithwicks,Paulaner,Murphys|Murphys Irish Stout,Kilkenny,Boddingtons,Carling,BrewDog|Punk IPA,Bass|Bass Pale Ale,Stella Artois 0.0,Kirin Ichiban,Presidente,Estrella Galicia,Franziskaner,Hofbrau|Hofbrau Munchen",
    "Duvel,Leffe,Chimay,Victoria,Brahma,Skol,Kingfisher,Singha,Chang,Estrella Damm,Warsteiner,Grolsch,Erdinger,Weihenstephaner,Orion,Coopers,Kronenbourg|1664,London Pride,Bavaria,Bitburger,Krombacher,Spaten,Lowenbrau,Clausthaler,Affligem,Jupiler,John Smiths,Old Speckled Hen,Fullers,Greene King,Hobgoblin,Innis and Gunn,Carib,Banks,Imperial,Aguila,Cusquena,Polar,Boags,Carlton Draught,Victoria Bitter|VB,Cascade,XXXX|Four X,Little Creatures,Kingfisher Ultra,Westvleteren,Orval,Rochefort,La Chouffe,Augustiner,Delirium Tremens,Efes,Bintang,Baltika,Quilmes,Mythos,Keo,Super Bock,Sagres,Beerlao,Bohemia,Belikin,Tusker,Staropramen,Stiegl,Timisoreana,Tripel Karmeliet,Westmalle,Achel,Rodenbach,Duchesse de Bourgogne,Kwak,La Trappe,Schneider Weisse,Schlenkerla,Ayinger,Flensburger,Reissdorf,Fruh Kolsch,Budvar|Budweiser Budvar,Velkopopovicky Kozel|Kozel,Krusovice,Okocim,Zywiec,Tyskie,Lech,Dreher,Moretti La Rossa,Menabrea,Mahou,Alhambra,Damm Inedit,Cruzcampo,Turia",
    "Cantillon"
  ],
  [
    "Name a song with a drink in its title.",
    "Margaritaville,Tequila,Red Red Wine,Tennessee Whiskey|Tennessee Whisky,Gin and Juice,Water",
    "Whiskey in the Jar|Whisky in the Jar,Champagne Problems,Beer Never Broke My Heart,Milkshake,Coffee,Espresso,Lemonade,Champagne Supernova,Shots,Beer,Beer in Mexico,Whiskey River,Tequila Makes Her Clothes Fall Off,Drink a Beer",
    "One Beer,One Margarita,Buy U a Drank|Buy You a Drank,Beer for My Horses,Juice,Diet Mountain Dew,Cola,Black Coffee,Beer Money,Beer Can Chicken,Beer Cant Fix,Beer with My Friends,Beer in the Headlights,Whiskey Lullaby,Whiskey on You,Whiskey and Rain,Whiskey Sour,Water Under the Bridge,Cold Water,Sweet Tea,Swimming Pools Drank|Swimming Pools",
    "Two Pina Coladas,Whiskey Glasses,Tequila Sunrise,Sangria,Strawberry Wine,Champagne Showers,Orange Juice,Cold Beer,Cherry Wine,One Bourbon One Scotch One Beer,I Like Beer,Pretty Good at Drinkin Beer,Beers on Me,Tequila Little Time,Tequila Shots,Tequila Does,Tequila and You,Watermelon Moonshine,Milk,Cherry Cola,Milk and Honey,Black Tea,Brass Monkey,Lilac Wine,Escape the Pina Colada Song|Escape,Mountain Dew,White Lightning,Milk and Alcohol,Scotch and Soda,Black Coffee in Bed,One Mint Julep,The Coffee Song,Java Jive,Scotch and Water,Two More Bottles of Wine,Cheap Wine,Spill the Wine,Summer Wine,Wine Beer Whiskey,Champagne and Reefer,Cigarettes and Coffee,Coffee and TV,Milk and Toast and Honey,Milk and Cereal",
    "Mas Tequila"
  ],
  [
    "Name a cocktail named after a place.",
    "Manhattan,Long Island Iced Tea|Long Island,Moscow Mule",
    "Singapore Sling,Cuba Libre,Irish Coffee,White Russian,Black Russian,Long Beach Iced Tea,Blue Hawaii,Blue Hawaiian,Tokyo Tea",
    "New York Sour,Brooklyn,Bronx,Cape Codder|Cape Cod,Boston Sour,Parisian,Colorado Bulldog,London Mule,Mexican Mule,Jamaican Mule,Tennessee Mule,Mississippi Punch",
    "Kentucky Mule,Kentucky Buck,Kentucky Colonel,New York Cocktail,Chicago Fizz,Mexican Firing Squad,Irish Mule,Miami Vice,Florentine,Spanish Coffee,Spanish Gin and Tonic,London Fog,Malibu Bay Breeze,Irish Car Bomb,Toronto,Brooklyn Heights,Queens,Greenpoint,Red Hook,Eastside,Holland House,Port of Spain,London Calling,Chicago,Milano Torino,Japanese Slipper,Bermuda Rum Swizzle,Philadelphia Fish House Punch,San Francisco Cocktail,Baltimore Bracer,Baltimore Bang,Cooperstown,Pegu Club,Hotel Nacional,Monte Carlo,Frisco Sour,East India Cocktail,Oaxaca Old Fashioned,Trinidad Sour,Porto Flip",
    "Alaska"
  ],
  [
    "Name a red wine grape variety.",
    "Merlot,Cabernet Sauvignon|Cab Sauv|Cabernet,Pinot Noir",
    "Malbec,Syrah|Shiraz,Zinfandel|Primitivo,Tempranillo|Tinta Roriz|Aragonez,Sangiovese",
    "Gamay,Grenache|Garnacha|Cannonau,Cabernet Franc|Cab Franc,Nebbiolo,Barbera,Pinotage,Garnacha Tintorera|Alicante Bouschet",
    "Mourvedre|Monastrell,Petit Verdot,Carmenere,Petite Sirah|Petit Sirah|Durif,Montepulciano,Dolcetto,Nero d Avola,Teroldego,Lambrusco,Negroamaro,Graciano,Pinot Meunier|Meunier,St Laurent,Refosco,Agiorgitiko,Xinomavro,Blaufrankisch,Zweigelt,Carignan,Cinsault,Corvina,Aglianico,Saperavi,Bobal,Mencia,Bonarda,Touriga Nacional,Frappato,Abouriou,Aleatico,Alfrocheiro,Alvarelhao,Ancellotta,Baga,Bastardo|Trousseau,Blauer Portugieser,Brachetto,Caladoc,Callet,Cesanese,Charbono,Concord,Corvinone,Counoise,Croatina,Dornfelder,Duras,Fer Servadou,Freisa,Gaglioppo,Grignolino,Grolleau,Isabella,Kadarka,Lagrein,Listan Negro,Malvasia Nera,Marselan,Mavrodaphne,Molinara,Mondeuse Noire,N?grette,Nerello Mascalese,Nerello Cappuccio,Norton,Pais,Pelaverga,Pineau d Aunis,Plavac Mali,Poulsard,Raboso,Rondinella,Ruche,Sagrantino,Schiava,Tibouren,Tinta Barroca,Tinta Cao,Touriga Franca,Trincadeira,Vranac",
    "Tannat"
  ],
  [
    "Name a pub game or bar sport.",
    "Darts,Pool|Billiards|Eight Ball|8 Ball,Trivia|Pub Quiz|Quiz,Beer Pong",
    "Foosball|Table Football,Shuffleboard,Snooker,Air Hockey,Poker,Jenga,Karaoke,Nine Ball|9 Ball,Blackjack,Flip Cup,Quarters,Beer Bowling,Arcade Games,Video Games,Card Games",
    "Pinball,Dominoes,Cribbage,Backgammon,Chess,Checkers,Table Tennis|Ping Pong,Cornhole,Bingo,Texas Holdem,Blackball,English Pool,Arm Wrestling,Golden Tee,Bowling,Connect Four|Connect 4,Uno,Yahtzee,Pac Man",
    "Skittles,Quoits,Bar Billiards,Liars Dice,Hook and Ring,Ring Toss,Beer Die|Beer Dice,Skee Ball,Pitch Penny,Ringing the Bull,Devil Among the Tailors,Euchre,Bridge,Gin Rummy,Rummy,Spades,Hearts,Whist,Tonk,Beer Mat Flipping,Soft Tip Darts,Cricket Darts,501,301,Killer Pool,Shove Penny,Toad in the Hole,Aunt Sally,Table Skittles,Dutch Shuffleboard|Sjoelen,Bat and Trap,Yard of Ale,Spoof,Shut the Box,Cribbage Doubles,Bezique,Brag,Three Card Brag,All Fours,Pitch and Toss,Long Alley Skittles,Northamptonshire Skittles,Devon Skittles,Table Quoits,Crokinole,Carrom,Carom Billiards,Five Pin Billiards,One Pocket,Straight Pool",
    "Shove Hapenny|Shove Halfpenny"
  ],
  [
    "Name a cocktail made with rum.",
    "Mojito,Daiquiri,Pina Colada,Rum and Coke|Cuba Libre,Mai Tai",
    "Dark and Stormy|Dark n Stormy,Rum Punch,Hurricane,Long Island Iced Tea|Long Island,Strawberry Daiquiri,Banana Daiquiri,Frozen Daiquiri,Raspberry Mojito,Strawberry Mojito,Blue Hawaii,Rum Runner,Bushwacker",
    "Zombie,Painkiller,Bahama Mama,Blue Hawaiian,Planters Punch,Hot Buttered Rum,Pineapple Daiquiri,Mango Daiquiri,Coconut Mojito,Grog,Rum Swizzle,Ti Punch,Bacardi Cocktail|Bacardi,Miami Vice,Air Mail,Flaming Dr Pepper,Milk Punch,Tom and Jerry",
    "Jungle Bird,Hemingway Daiquiri|Papa Doble,Old Cuban,El Presidente,Queens Park Swizzle,Mary Pickford,Cable Car,Yellow Bird,Fish House Punch|Philadelphia Fish House Punch,Ancient Mariner,Test Pilot,Cobras Fang,Flaming Volcano,Royal Bermuda Yacht Club,Cojito,Bumbo,Fluffy Duck,Hotel Nacional Special,Macua,Three Dots and a Dash,Jet Pilot,Navy Grog,Between the Sheets,Barracuda,Hotel Nacional,Port au Prince,Tradewinds,Dr Funk,Sumatra Kula,QB Cooler,Mr Bali Hai,Blow My Skull,Gunfire,Cremat,Cuban Sunset",
    "Corn n Oil"
  ],
  [
    "Name a TV show with a recurring bar or pub.",
    "Cheers,How I Met Your Mother|HIMYM,The Simpsons,Its Always Sunny in Philadelphia|Always Sunny|IASIP|Its Always Sunny",
    "New Girl,Peaky Blinders,The Sopranos",
    "Frasier,EastEnders,Coronation Street,Family Guy,Greys Anatomy,True Blood,Ted Lasso,The Office,Shameless,Sons of Anarchy,Yellowstone,Virgin River,The Ranch,Superstore,Archer,Schitts Creek,Game of Thrones",
    "Star Trek Deep Space Nine|Deep Space Nine|DS9,The Wire,Brooklyn Nine Nine|Brooklyn 99,Bobs Burgers,South Park,Supernatural,Buffy the Vampire Slayer|Buffy,The Vampire Diaries,Letterkenny,Lucifer,Jessica Jones,Happy Endings,The Mindy Project,The Walking Dead,The Deuce,Boardwalk Empire,Justified,Longmire,Twin Peaks,The L Word,Northern Exposure,Shoresy,Emmerdale,Hollyoaks,Still Game,Only Fools and Horses,The League,Three’s Company,The Cleveland Show,Trailer Park Boys,Deadwood,Firefly,The Good Place,Lost Girl,Horace and Pete,Sullivans Crossing,Men Behaving Badly,Early Doors,Two Pints of Lager and a Packet of Crisps,The Royle Family,Bottom,Auf Wiedersehen Pet,The Young Ones,Black Books,The Inbetweeners",
    "Fawlty Towers"
  ]
]
