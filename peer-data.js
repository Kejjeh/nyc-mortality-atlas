// NTD calendar-year heavy rail. Within each year: fatalities in homicide-coded
// events and unlinked passenger trips. Zeros mean no matching event in the extract.
const railYears = [2023, 2024, 2025];
const railPeers = {
  'New York City Transit': [[4,2027285255],[8,2207269846],[3,2315209369]],
  'Los Angeles Metro': [[1,25899711],[1,22471851],[0,20991199]],
  'Chicago CTA': [[1,117447140],[4,127463409],[6,138392897]],
  'Atlanta MARTA': [[2,31542517],[4,29947777],[0,30791709]],
  'Washington Metro': [[3,136436819],[1,159695644],[0,188550828]],
  'Boston MBTA': [[0,85911125],[0,86380035],[0,104131916]]
};

// NHTSA Bicyclists and Other Cyclists, city table. Fatalities and population.
const cyclePeers = {
  'New York City': [[22,8258035],[18,8478072]],
  'Los Angeles': [[10,3820914],[13,3878704]],
  'Chicago': [[7,2664452],[4,2721308]],
  'Atlanta': [[1,510823],[1,520070]],
  'Washington, DC': [[3,678972],[1,702250]],
  'Boston': [[1,653833],[1,673458]],
  'Houston': [[16,2314157],[9,2390125]],
  'Phoenix': [[7,1650070],[16,1673164]],
  'Philadelphia': [[9,1550542],[5,1573916]],
  'San Antonio': [[8,1495295],[6,1526656]],
  'San Diego': [[2,1388320],[4,1404452]],
  'Dallas': [[5,1302868],[0,1326087]],
  'Fort Worth': [[0,978468],[0,1008106]]
};
// NYC DOT Bike Network and Ridership, annual trips in millions starting 2010.
const cycleTripMillions = [91.3,98.6,116.8,138.7,153.3,164.3,167.9,178.9,186.2,193.5,null,200.8,222.7,226.3];
// Census ACS 1-year B08301, bicycle (E018, M018). Each pair is the city
// estimate and 90% margin of error for resident workers age 16+, 2023 then 2024.
const bicycleCommuters = {
  'New York City': [[62440,5373],[70035,5880]],
  'Chicago': [[22175,3721],[25352,3664]],
  'Boston': [[9576,1681],[10655,1851]],
  'Washington, DC': [[13276,2244],[15633,2125]],
  'Los Angeles': [[14385,2599],[11908,1948]],
  'Atlanta': [[1847,618],[2738,771]]
};
const nyRailService = {passengerMiles:8111715207,trainMiles:39245139,trainHours:2453464,boardings:2315209369};
