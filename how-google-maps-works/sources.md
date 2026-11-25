# How Google Maps Works: sources and hand-off

## On-screen quotes (each located verbatim on the live page before it was highlighted)

- `imagery_cams`: "each equipped with nine cameras that capture high-definition imagery from every vantage point possible"  
  https://blog.google/products/maps/google-maps-101-how-imagery-powers-our-map/
- `imagery_miles`: "more than 10 million miles of Street View imagery"  
  https://blog.google/products/maps/google-maps-101-how-imagery-powers-our-map/
- `imagery_pop`: "covering more than 98% of the entire population"  
  https://blog.google/products/maps/google-maps-101-how-imagery-powers-our-map/
- `imagery_lidar`: "lidar sensors that use laser beams to accurately measure distance"  
  https://blog.google/products/maps/google-maps-101-how-imagery-powers-our-map/
- `imagery_meter`: "with accuracy down to the meter"  
  https://blog.google/products/maps/google-maps-101-how-imagery-powers-our-map/
- `mapworld_sources`: "Our data comes from more than 1,000 third-party sources from all over the world."  
  https://blog.google/products/maps/google-maps-101-how-we-map-world/
- `mapworld_buildings`: "enabling us to map as many buildings in one year as we mapped in the previous 10"  
  https://blog.google/products/maps/google-maps-101-how-we-map-world/
- `tiles_zoom0`: "we assume a map at zoom level 0 is a single tile of the base tile size"  
  https://developers.google.com/maps/documentation/javascript/coordinates
- `tiles_px256`: "the
  basic Mercator Google Maps tile is 256 x 256 pixels"  
  https://developers.google.com/maps/documentation/javascript/coordinates
- `tiles_deg85`: "approximately
  +/- 85 degrees"  
  https://developers.google.com/maps/documentation/javascript/coordinates
- `bluedot_circle`: "You could be anywhere within the light blue circle."  
  https://support.google.com/maps/answer/2839911?hl=en&co=GENIE.Platform%3DAndroid
- `bluedot_wifi`: "The location of nearby Wi-Fi networks helps Maps know where you are."  
  https://support.google.com/maps/answer/2839911?hl=en&co=GENIE.Platform%3DAndroid
- `traffic101_billion`: "over 1 billion kilometers are driven with Google Maps"  
  https://blog.google/products/maps/google-maps-101-how-ai-helps-predict-traffic-and-determine-routes/
- `traffic101_f280`: "typically has vehicles traveling at a speed of 65mph between 6-7am, but only at 15-20mph in the late afternoon"  
  https://blog.google/products/maps/google-maps-101-how-ai-helps-predict-traffic-and-determine-routes/
- `traffic101_p97`: "our predictions have been consistently accurate for over 97% of trips"  
  https://blog.google/products/maps/google-maps-101-how-ai-helps-predict-traffic-and-determine-routes/
- `traffic101_quality`: "Is the road paved or unpaved, or covered in gravel, dirt or mud?"  
  https://blog.google/products/maps/google-maps-101-how-ai-helps-predict-traffic-and-determine-routes/
- `traffic101_highway`: "driving down a highway is often more efficient than taking a smaller road with multiple stops"  
  https://blog.google/products/maps/google-maps-101-how-ai-helps-predict-traffic-and-determine-routes/
- `traffic101_gov`: "authoritative data from local governments and real-time feedback from users"  
  https://blog.google/products/maps/google-maps-101-how-ai-helps-predict-traffic-and-determine-routes/
- `bright2009_bits`: "your phone sends anonymous bits of data back to Google describing how fast you're moving"  
  https://googleblog.blogspot.com/2009/08/bright-side-of-sitting-in-traffic.html
- `bright2009_thousands`: "across thousands of phones moving around a city at any given time"  
  https://googleblog.blogspot.com/2009/08/bright-side-of-sitting-in-traffic.html
- `bright2009_delete`: "we find the start and end points of every trip and permanently delete that data"  
  https://googleblog.blogspot.com/2009/08/bright-side-of-sitting-in-traffic.html
- `deepmind_p50`: "improve the accuracy of real time ETAs by up to 50%"  
  https://deepmind.google/discover/blog/traffic-prediction-with-advanced-graph-neural-networks/
- `deepmind_super`: "consisting of multiple adjacent segments of road that share significant traffic volume"  
  https://deepmind.google/discover/blog/traffic-prediction-with-advanced-graph-neural-networks/

## Other facts in the narration

- GPS altitude 20,200 km; smartphone accuracy "within a 4.9 m (16 ft.) radius under open sky": https://www.gps.gov/gps-accuracy (shown as a figure with a GPS.gov source line, not as a page capture)
- Blue-dot sources (GPS, Wi-Fi, cell towers) and "You could be anywhere within the light blue circle": https://support.google.com/maps/answer/2839911
- 67 ms and 86 ms signal times: distance / speed of light (20,200 km and ~25,800 km slant range at the horizon / 299,792 km/s)
- 4^20 = 1,099,511,627,776 tiles at zoom 20: arithmetic from the x4-per-level rule in Google's tile documentation
- Greenland 2.2M km2, Africa 30.4M km2 (about 14x): general reference figures
- Dijkstra, "A Note on Two Problems in Connexion with Graphs", Numerische Mathematik 1, 269-271 (1959)
- Google has not published its current routing algorithm; the narration says so. Dijkstra and A* runs on screen are real runs on OpenStreetMap data for downtown San Francisco.

## Real vs drawn

- Real: every photo (Wikimedia Commons, public domain or CC0, list below), every page capture, all street geometry and map tiles (OpenStreetMap, credited on screen), the Dijkstra/A* searches.
- Drawn / placeholder: the phone screen in the cold open and outro (not the real Google Maps app), satellite icons, the lidar diagram, building outlines on the aerial photo, database rows.
- Illustrative and labelled on screen: simulated phones and traffic colours, the dashed part of the speed-by-hour chart (only 65 mph at 6-7 am and 15-20 mph late afternoon are Google's), the Supersegment chunks, per-edge travel times, the 6:42 arrival time.

## Photos (no credit required)

- sv_pin: Public domain, File:GoogleStreetViewCar Subaru Impreza at Google Campus.JPG  
  https://commons.wikimedia.org/wiki/File:GoogleStreetViewCar_Subaru_Impreza_at_Google_Campus.JPG
- sv_black: CC0, File:Google Street View camera car in Barcelona.jpg  
  https://commons.wikimedia.org/wiki/File:Google_Street_View_camera_car_in_Barcelona.jpg
- sv_close: CC0, File:Google Street View car in Bern.jpg  
  https://commons.wikimedia.org/wiki/File:Google_Street_View_car_in_Bern.jpg
- sv_white: CC0, File:Street View Car Prague Czech Republic B.jpg  
  https://commons.wikimedia.org/wiki/File:Street_View_Car_Prague_Czech_Republic_B.jpg
- earth_a: Public domain, File:Blue Marble Western Hemisphere.jpg  
  https://commons.wikimedia.org/wiki/File:Blue_Marble_Western_Hemisphere.jpg
- earth_c: Public domain, File:Earth Eastern Hemisphere.jpg  
  https://commons.wikimedia.org/wiki/File:Earth_Eastern_Hemisphere.jpg
- traffic_day: CC0, File:Hwy404TrafficJam.jpg  
  https://commons.wikimedia.org/wiki/File:Hwy404TrafficJam.jpg
- construction: Public domain, File:Temporary nighttime lane closures on Sacramento's Watt Avenue bridge (9524675577).jpg  
  https://commons.wikimedia.org/wiki/File:Temporary_nighttime_lane_closures_on_Sacramento%27s_Watt_Avenue_bridge_(9524675577).jpg
- gravel: CC0, File:Gravel road, car in viewfield for scale.jpg  
  https://commons.wikimedia.org/wiki/File:Gravel_road,_car_in_viewfield_for_scale.jpg
- skyline: CC0, File:Drone view of a city (Unsplash).jpg  
  https://commons.wikimedia.org/wiki/File:Drone_view_of_a_city_(Unsplash).jpg
- ortho_maritime: CC0, File:2024 Aerial of San Francisco Maritime Plaza With Boundary.jpg  
  https://commons.wikimedia.org/wiki/File:2024_Aerial_of_San_Francisco_Maritime_Plaza_With_Boundary.jpg
- ortho_embarc: CC0, File:2024 Aerial of San Francisco Embarcadero Plaza With Boundary.jpg  
  https://commons.wikimedia.org/wiki/File:2024_Aerial_of_San_Francisco_Embarcadero_Plaza_With_Boundary.jpg
- router_b: Public domain, File:Netgear-Nighthawk-AC1900-WiFi-Router.jpg  
  https://commons.wikimedia.org/wiki/File:Netgear-Nighthawk-AC1900-WiFi-Router.jpg
- i280_aerial: CC0, File:Junípero Serra freeway (Unsplash).jpg  
  https://commons.wikimedia.org/wiki/File:Jun%C3%ADpero_Serra_freeway_(Unsplash).jpg
- i280_road: Public domain, File:America's Highways 1776–1976 - page 365.jpg  
  https://commons.wikimedia.org/wiki/File:America%27s_Highways_1776%E2%80%931976_-_page_365.jpg
- sf_plane: CC0, File:Aerial view of Pacifica and San Francisco.jpg  
  https://commons.wikimedia.org/wiki/File:Aerial_view_of_Pacifica_and_San_Francisco.jpg
- sf_plane2: CC0, File:Aerial view of northern San Mateo county and San Francisco, looking north.jpg  
  https://commons.wikimedia.org/wiki/File:Aerial_view_of_northern_San_Mateo_county_and_San_Francisco,_looking_north.jpg
- gps_museum: CC0, File:GPS-0012 San Diego Air & Space Museum.jpg  
  https://commons.wikimedia.org/wiki/File:GPS-0012_San_Diego_Air_%26_Space_Museum.jpg
- tower: CC0, File:Cell tower In Peristeri, Greece.jpg  
  https://commons.wikimedia.org/wiki/File:Cell_tower_In_Peristeri,_Greece.jpg
- berlin_night: CC0, File:New year 2021 exclusion zone Berlin Potsdamer Straße Kleistpark 01.jpg  
  https://commons.wikimedia.org/wiki/File:New_year_2021_exclusion_zone_Berlin_Potsdamer_Stra%C3%9Fe_Kleistpark_01.jpg
- phone in hand (cut-out): Unsplash free licence, photo-1585060282215-39a72f82385c

## Narration

- ElevenLabs, voice "Jon - Children's Storyteller" (JYUzXNeyCPmymMkfcicu), eleven_multilingual_v2, one take per chapter, 8 takes, 6,939 credits.
- No music or sound effects.