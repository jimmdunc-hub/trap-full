// TRAP FULL — Episode 7: "The Ride-Along". Data only (schema 1); engine is index.html.
// Spec: design/episodes/ep7-plan.md (Director draft, Nov 28 2026) + ep7-sim/ep7_draft_sim.py. Build requested Dec 5 2026 (Piquin via Cortana's relay).
//  Built on feature/ep7 only; not merged, not published. Unlocks Dec 9, 2026, 08:00 CT (Piquin, Dec 5).
// Canon: Pete is a licensed journeyman under master plumber Mr. Hollis (story bible). The Youngster is a registered apprentice under Pete's direct supervision.
//  Tanner (Rick the GC's 19-year-old nephew, films for social media) and Mrs. Garza (taco-shop owner) are new; names per the Nov 28 decisions log.
// Meters: the Pressure slot is relabeled Rush (the lunch line building) for this episode only. Rush >= 100 at any time = Lunch Rush (failEnding).
//  Drift: e7_04..e7_12 add +6 Rush on entry. Dale: 5 hacks placed (e7_03, e7_06 always; e7_10, e7_11 after 1+; e7_12 after 2+), the 3rd ends it on the spot (hackChain).
//  The camera is flags, not a meter: filmRules / freeCam / noCam, corrected, glueClip, badClip, postedRaw, reviewedClip, nephewFetched, nephewFlush.
// Code cites checked against the model code text before build (Dec 5 2026; Texas cities adopt UPC or IPC):
//  IPC 2021 405.4 (floor outlet fixtures connect with a floor flange; the flange is attached to the drain and anchored to the structure) ok;
//  IPC 2021 405.4.2 (floor outlet fixtures secured to the floor or flange with corrosion-resistant screws or bolts) ok; IPC 2021 405.6 (fixture-to-floor joints sealed) ok;
//  UPC 2021 402.6 (flanged fixture connections: bolted with an approved gasket, washer or setting compound; flange on a firm base) ok;
//  UPC 2021 402.6.2 (securing closet flanges: corrosion-resistant closet bolts/screws of a size and number to support the fixture) ok;
//  Texas apprentice = Occupations Code 1301.002(6) (registered with TSBPE, direct supervision of a licensed plumber), same WHY line as Ep6.
//  One-wax-ring / thicker ring / extender is manufacturer guidance, not code, and the tip says so by not citing code.
// No gas: the kitchen is scenery. No electrical beats. No brand names in art or copy (generic wax ring, bolts, shims; the shop sign just says TACOS).
(function(){
function spr(file,n,w,h,s,f,alt){const kf={2:"p2",3:"k3",4:"p4"}[n];
 const pos=(typeof f==="number"&&n>1)?(f/(n-1)*100)+"% 0":"0 0";
 const anim=(typeof f!=="number"&&kf)?";animation:"+kf+" "+(n*0.3)+"s steps("+n+") infinite":"";
 return '<span role="img" aria-label="'+(alt||"")+'" style="display:inline-block;vertical-align:middle;width:'+(w*s)+'px;height:'+(h*s)+'px;background-image:url(assets/img/'+file+');background-size:'+(n*100)+'% 100%;background-position:'+pos+';image-rendering:pixelated'+anim+'"></span>';}
const DARLENE=spr("portrait_darlene.png",1,32,32,2,undefined,"Darlene, dispatch");
const SANTO=spr("portrait_santo.png",1,32,32,2,undefined,"El Santo de Petin");
const GARZA=spr("portrait_garza.png",1,32,32,2,undefined,"Mrs. Garza");
const WHY="The licensed plumber answers for the job being safe and to code. In Texas an apprentice is registered with the state plumbing board and works under a licensed plumber's direct supervision.";
const br="<br>";
// stage helpers (320x180 stage px). Restroom floor line: feet at y 149 (Art's REV 2 real scale). toilet_set 40x36 x3 (0 set, 1 rocking, 2 lid off) at Art's TX,TY.
const TOILET=f=>["toilet_set.png",140,117,40,36,f,3];
const PETE=(x,f)=>["pete_idle.png",x,85,48,64,f===undefined?-1:f,2];
const PETEW=x=>["pete_work.png",x,85,48,64,-1,4];
const BOY=(x,file)=>[file||"boy_idle.png",x,89,40,60,-1,2];
// Tanner 48x64 x3 (0 idle, 1 filming, 2 lifting). With "no phones" (noCam) he never films.
const TANNER=x=>[{if:{notFlags:["noCam"]},ov:["tanner.png",x,85,48,64,1,3]},{if:{flags:["noCam"]},ov:["tanner.png",x,85,48,64,0,3]}];
const REC=[{if:{notFlags:["noCam"]},ov:["ui_rec_frame.png",0,0,320,180,0,1]},{if:{notFlags:["noCam"]},ov:["ui_rec_text.png",0,0,320,180,0,1]}];
const CLOSED=["bg_taco_restroom_text.png",0,0,320,180,0,1];
const VANDOORS=["bg_alley_van_doors.png",0,0,320,180,0,1];
registerEpisode({
id:"ep07",title:"The Ride-Along",week:7,schema:1,release:"2026-12-09T08:00-06:00", // Must match episodes/index.js.
start:{scene:"e7_01",P:10,R:50,T:60,flags:{}},
meters:["P","R","T"],
meterLabels:{P:"Rush",T:"Mrs. Garza's patience"},
meterIcons:{P:"icon_rush.png"},
brandMark:"mark_plumbpetin_teardrop.png",
uiSkin:"ep3",
chipLabels:{P:"Rush",R:"Rep",T:"Patience"},
bgCaptions:{van_stage:"The van",taco_dining_remodel:"Mrs. Garza's dining room",taco_restroom:"The restroom",taco_restroom_pulled:"The restroom",alley_van:"The alley"},
codeTip:"flangeE7",
thumb:"assets/img/thumb_ep07.png",
hackThreshold:3,
hackChain:{panel:"e7_endDale",threshold:3}, // Dale's 3rd hack ends it on the spot (Ep0 h_chain pattern)
resultFrame:{src:"assets/img/result_frame_1200x675.png",window:[42,42,701,413]},
art:["bg_van_stage.png","bg_taco_dining_remodel.png","bg_taco_dining_remodel_text.png","bg_taco_restroom.png","bg_taco_restroom_pulled.png","bg_taco_restroom_text.png","bg_alley_van.png","bg_alley_van_doors.png",
 "tanner.png","garza.png","portrait_garza.png","rick_gc.png","pete_idle.png","pete_work.png","pete_lift.png","boy_idle.png","boy_oops.png","boy_drink.png","boy_lift.png","toilet_set.png","toilet_pulled_cardboard.png","santo_bumper.png","portrait_santo.png","portrait_darlene.png",
 "prop_closet_flange_broken.png","prop_flange_repair_ring.png","prop_wax_ring.png","prop_wax_ring_double.png","prop_closet_bolts.png","prop_rag_kevin.png","prop_tape_note.png","prop_tape_note_text.png","prop_toilet_shims.png",
 "prop_yogurt_receipt_e7.png","prop_gimbal_phone.png","prop_horchata.png","prop_churro.png","prop_sticky_note.png",
 "fx_slosh.png","fx_wax_smear.png","fx_stink_lines.png","icon_rush.png","ui_rec_frame.png","ui_rec_text.png","mark_plumbpetin_teardrop.png","thumb_ep07.png",
 "card_kevins_tape.png","card_kevins_tape_text.png",
 "card_endDoubleRingE7.png","card_endLunchRushE7.png","card_endLunchRushE7_text.png","card_endKevinLivesE7.png","card_endRockingE7.png","card_endViralE7.png","card_endViralE7_text.png",
 "card_endOutOfOrderE7.png","card_endOutOfOrderE7_text.png","card_endLicensedE7.png","card_endKevinRetireE7.png","card_endKevinRetireE7_text.png"],
sprites:{boy:{idle:"boy_idle.png",drink:"boy_drink.png",frames:2,w:40,h:60}},
collectible:{id:"kevinsTape",name:"Kevin's Tape card",sprite:"card_kevins_tape",overlay:"card_kevins_tape_text.png",scene:"e7_06",choice:0,
 atEnd:{flag:"ragNoted",notEndings:["e7_endDale"]}, // cosmetic, no gate: any ending but Dale's Double Ring, only if the Youngster taped the note on the tank
 card:"card_kevins_tape.png",cardOverlay:"card_kevins_tape_text.png",
 cardText:"The Youngster's masking-tape note, stuck on the tank lid while the toilet was off: RAG IN FLANGE. It's the reason the rag came out before the toilet went back on."+br+"<b>Tip:</b> A rag in an open toilet flange keeps sewer gas out while the toilet's off. It comes out before the toilet goes back on, every time. Call a licensed plumber."},
counters:[
 {id:"daleNotes",label:"Dale notes found",flags:["daleNote1","daleNote2","daleNote3","daleNote4","daleNote5"]},
 {id:"yogurtE7",label:"Industrial-yogurt receipt",flags:["yogurtFound"],allText:"Under the tank lid. Again."}],
tips:{
 caulkE7:"A bead of caulk where a toilet meets the floor seals that joint (IPC 405.6). It doesn't fix a leak: water at the base means the wax seal or the flange has failed, and the toilet comes up. Call a licensed plumber.",
 toiletDrainE7:"Before a toilet comes up, the supply stop gets closed and the tank and bowl get flushed and sponged dry, so nothing sloshes. Call a licensed plumber.",
 liftE7:"A toilet comes up straight, two people, hands on the bowl, onto cardboard, so the wax stays on the horn and off the floor. Call a licensed plumber.",
 ragFlangeE7:"A rag in an open toilet flange keeps sewer gas out while the toilet's off. It comes out before the toilet goes back on, every time. Call a licensed plumber.",
 flangeE7:"A toilet bolts to a closet flange, and the flange is fastened to the drain and anchored to the floor (IPC 405.4, UPC 402.6). A broken flange gets repaired or replaced. Bolting to one good ear lets the toilet rock, and a rocking toilet breaks its wax seal. Call a licensed plumber.",
 boltsE7:"A toilet is held down with corrosion-resistant closet bolts or screws into the flange or floor (IPC 405.4.2, UPC 402.6.2). Glue in place of bolts isn't a repair. Call a licensed plumber.",
 waxRingE7:"One wax ring per toilet. If the flange sits low, the fix is a thicker ring or a flange extender as the toilet maker says, not two rings stacked; stacked rings can shift and leak. Call a licensed plumber.",
 snugE7:"Toilet bolts get snugged evenly with the bowl level on shims made for it; over-tightening can crack the china. Call a licensed plumber.",
 testFlushE7:"After a toilet is set, flush it a few times and hold a dry paper towel at the base and the supply connection. Any damp spot means it comes back up. Call a licensed plumber.",
 cameraE7:"On a job, film the work, not the customers, and never post a hack you haven't checked with the plumber.",
 kevinE7:"A rag in the flange blocks sewer gas while the toilet is off, but it has to come out before the toilet is set. Use one wax ring, never two, on a flange that's solid and fastened down. Call a licensed plumber."
},
failEnding:"e7_endRush",
driftAmount:6,
driftText:"The line's out to the salsa bar. (+6 Rush)",
santo:{chance:0.07,meter:"R",amount:3,enter:["e7_13"],if:{flags:["flangeFixed","ragOut","level"],notFlags:["rocks"],dalehacks:"0"},
 text:SANTO+" Out in the alley, El Santo de Petin, patron of Mission San Petin, is sitting on the van's back bumper like he's waiting on a ride. He holds a sprig of chile petín, and a plain halo ring floats over his head. The {boy} offers him a taco from Mrs. Garza's bag. He takes one bite, nods once, and he's gone. The bumper isn't even warm. Pete never looked up from the invoice."},
resolveCallback:{unlessFlag:"tested",R:-10,text:"Nobody watched it flush. Pete knows it. (−Rep)"},
resolve:[
 {if:{dalehacks:">=3"},to:"e7_endDale"},
 {if:{P:">=100"},to:"e7_endRush"},
 {if:{flags:["ragIn"]},to:"e7_endKevinLives"},
 {if:{flags:["rocks"]},to:"e7_endRocking"},
 {if:{any:[{flags:["badClip"]},{flags:["glueClip"],notFlags:["corrected"]},{flags:["postedRaw","freeCam"]}],notFlags:["reviewedClip"]},to:"e7_endViral"},
 {if:{any:[{R:"<42"},{T:"<25"},{notFlags:["tested"]}]},to:"e7_endOutOfOrder"},
 {if:{flags:["corrected","nephewFetched","nephewFlush","tested"],notFlags:["ragIn","rocks","badClip"],dalehacks:"0",R:">=46",T:">=28"},to:"e7_endKevinRetire"}, // secret: 0 hacks, no violation (rules above), on-camera correction + Tanner's two jobs
 {to:"e7_endLicensed"}],
vanRunLines:{chance:0.6,failT:[6,6],failP:10,failSeconds:45,successT:-2,
 fail:["The {boy} comes back with a horchata \"for the wax ring.\" No wax ring. He goes back.",
  "The {boy} comes back with a churro and a very good attitude. No bolts. He goes back.",
  "The {boy} comes back with nothing. He forgot what he went for halfway across the alley. He goes back."],
 success:["The {boy} comes back with one wax ring and two closet bolts. Right parts, first try. Mrs. Garza claps, incorrectly."],
 pepperHighR:2,pepperHighNote:"Pete takes the wax ring without looking and says, \"Good hands.\" "},
stage:{kevin:false,water:"none",peteHide:true,whoLow:["taco_dining_remodel","e7_08","e7_12"],// speaker label bottom-right in the dining room (off the TACOS sign) and in the REC scenes e7_08/e7_12 (REC dot + text sit top-right)
 decor:{
  e7_01:[["boy_idle.png",200,112,40,60,-1,2]],
  e7_02:[["bg_taco_dining_remodel_text.png",0,0,320,180,0,1],["rick_gc.png",8,85,48,64,-1,2],PETE(118),["garza.png",206,85,48,64,0,2],...TANNER(256)],
  e7_03:[CLOSED,TOILET(2),["prop_sticky_note.png",166,112,16,16,0,1],["prop_yogurt_receipt_e7.png",184,112,16,24,0,1],PETE(86),BOY(196),...TANNER(240)],
  e7_04:[CLOSED,TOILET(0),{if:{flags:["slosh"]},ov:["fx_slosh.png",136,140,48,16,1,3]},PETEW(88),BOY(196),...TANNER(240)],
  e7_05:[CLOSED,["pete_lift.png",94,85,48,64,0,1],TOILET(0),["boy_lift.png",182,89,40,60,0,1],{if:{notFlags:["noCam"]},ov:["tanner.png",246,85,48,64,1,3]}],
  e7_06:[CLOSED,["toilet_pulled_cardboard.png",214,108,48,44,0,1],["fx_stink_lines.png",150,118,16,24,1,3],PETE(72),BOY(270)],
  e7_07:[CLOSED,["toilet_pulled_cardboard.png",214,108,48,44,0,1],["fx_stink_lines.png",150,118,16,24,2,3],PETEW(92),...TANNER(266)],
  e7_08:[CLOSED,["toilet_pulled_cardboard.png",214,108,48,44,0,1],PETE(92),BOY(160),...TANNER(266),...REC],
  e7_09:[VANDOORS,BOY(40),PETE(92),{if:{notFlags:["noCam"]},ov:["tanner.png",134,85,48,64,0,3]}],
  e7_10:[CLOSED,["toilet_pulled_cardboard.png",214,108,48,44,0,1],{if:{flags:["ragNoted"]},ov:["prop_tape_note.png",196,92,84,14,0,1]},{if:{flags:["ragNoted"]},ov:["prop_tape_note_text.png",196,92,84,14,0,1]},PETEW(88),BOY(140),...TANNER(268)],
  e7_11:[CLOSED,TOILET(0),["prop_toilet_shims.png",108,152,24,16,0,1],["prop_closet_bolts.png",186,152,16,16,0,1],PETEW(88),BOY(206),...TANNER(250)],
  e7_12:[CLOSED,TOILET(0),["prop_sticky_note.png",166,112,16,16,0,1],PETE(86),BOY(200),...TANNER(244),...REC],
  e7_13:[VANDOORS,{if:{flags:["blessed"]},ov:["santo_bumper.png",186,72,48,64,-1,2]},BOY(40),PETE(92),{if:{notFlags:["noCam"]},ov:["tanner.png",134,85,48,64,0,3]}],
  e7_14:[["bg_taco_dining_remodel_text.png",0,0,320,180,0,1],BOY(70),PETE(118),["garza.png",206,85,48,64,1,2],...TANNER(256)]}},
scoring:{parSeconds:660},
verify:{endings:8,decisions:[14,14],excludeFromRange:["e7_endRush","e7_endDale"],
 // picks per decision (0-based choice index), e7_01..e7_14. Found and checked by tests/ep7_scripts.js.
 playScripts:[
  {picks:[0,0,0,0,0,0,0,0,1,0,0,1,0,0]},    // Kevin's Retirement (secret): camera rules, corrected on camera, Tanner reads the labels, Tanner's test flush
  {picks:[0,0,0,0,0,0,0,0,0,0,0,0,0,0]},    // Licensed Lesson: every first option (the Boy reads the list back, Pete's own test)
  {picks:[0,0,0,0,0,0,0,0,3,0,0,0,0,0]},    // Licensed Lesson: Pete goes to the van himself
  {picks:[0,2,0,0,0,0,0,1,0,0,0,0,0,0]},    // Licensed Lesson on the no-phones route (on-camera beats locked)
  {picks:[0,0,0,0,0,1,0,0,0,2,0,0,0,0]},    // Kevin Lives: no tape note, "fast" set with the rag still in, caught by the test
  {picks:[0,0,0,0,0,1,0,0,0,2,0,2,0,0]},    // Kevin Lives (11:05 variant): rag in and never tested
  {picks:[0,0,0,0,0,0,1,0,0,0,0,0,0,0]},    // Rocking Chair: bolted to the one good ear
  {picks:[0,0,0,0,0,0,0,0,0,0,3,0,0,0]},    // Rocking Chair: "It's fine" (no shims)
  {picks:[0,0,0,0,0,0,0,2,0,0,0,0,0,2]},    // Viral: the Boy's "two is twice as good" clip, never reviewed
  {picks:[0,0,0,0,0,0,2,1,0,0,0,0,0,2]},    // Viral: Tanner's glue clip, not corrected on camera
  {picks:[0,1,0,0,0,0,0,0,0,0,0,0,2,2]},    // Viral: free camera, posted raw from the alley
  {picks:[0,0,0,0,0,0,0,0,0,0,0,2,0,0]},    // Out of Order: "looks good from here" (untested)
  {picks:[0,0,2,0,0,2,0,0,0,3]},            // Dale's Double Ring: caulk, stack a ring, two for luck (3 hacks)
  {picks:[1,1,1,2,2,1,2,1,3,0]}]},          // Lunch Rush: stop open, pull it full, rock it off, glue clip, Pete's van trip
scenes:{
e7_01:{who:"Darlene (radio)",bg:"van_stage",text:DARLENE+" The van radio crackles. Darlene: \"Petin, Mrs. Garza's taco shop off the highway. Toilet rocks, water at the base, and lunch is at eleven. Oh, and Rick's nephew is riding with you today. He has a <em>gimbal</em>.\" Pete, licensed journeyman, looks at the clock, then at you. \"One restroom, one lunch rush. Load up, Youngster.\"",
 choices:[{label:"\"Ask Darlene what Mrs. Garza saw.\"",next:"e7_02",effects:{R:3,T:-2},setFlags:["askedDetails"],correct:true,note:"Darlene: \"Rocks like a boat, she says, and her cousin's husband caulked it twice.\" Pete puts the flange repair kit on the truck without a word."},
          {label:"\"Rolling, Darlene.\"",next:"e7_02",effects:{T:2},note:"Fast start. Nobody packed the flange kit, but nobody knows that yet."},
          {label:"Load the donut bucket \"for the customer\"",next:"e7_02",effects:{T:5,R:-3},note:"She owns a taco shop. She is touched anyway. Pete is touched that there's no room left for the wet vac."}]},
e7_02:{who:"Mrs. Garza",bg:"taco_dining_remodel",text:GARZA+" Mrs. Garza's dining room is half drywall dust: Rick is remodeling it. Rick, from a ladder: \"Seen it a million times. Toilets rock.\" Mrs. Garza, brisk and kind, points down the hall: \"One restroom, eleven o'clock, and a line that does not forgive.\" Then Tanner, nineteen, phone already on a gimbal and already recording: \"Big fan. Can I film? My uncle says plumbing is content.\"",
 choices:[{label:"Camera rules: film the work, not customers, no faces without asking, CLOSED sign up first",next:"e7_03",effects:{R:3,T:-2},setFlags:["filmRules"],correct:true,tip:"cameraE7",note:"Tanner nods like he's taking notes, because he is. The CLOSED sign goes up on the restroom door before the phone goes in."},
          {label:"\"Film whatever, man.\"",next:"e7_03",effects:{T:2},setFlags:["freeCam"],tip:"cameraE7",note:"Tanner films the menu board, the line, Rick's ladder, and the inside of his own nose by accident."},
          {label:"\"No phones on my job.\"",next:"e7_03",effects:{R:-2,T:-3},setFlags:["noCam"],tip:"cameraE7",note:"The phone goes in the hoodie pocket. Tanner sulks for one full minute, then asks if he can at least hold the bucket."}]},
e7_03:{who:"The restroom",bg:"taco_restroom",onEnter:["daleNote1","yogurtFound"],text:"Single-user restroom: tile, one lav, one toilet. The grout around the toilet's base is dark and wet. Taped to the tank lid, in Dale's handwriting: \"CAULKED IT. TWICE. —D.\" Under the lid, folded neat: a receipt for industrial yogurt. Also Dale's handwriting. Nobody asks. Pete: \"Rocks like a boat, she said.\" He puts a knee to it. It rocks like a boat.",
 choices:[{label:"Rock test, then find where the water's coming from",next:"e7_04",effects:{R:4,T:-2},setFlags:["diagnosed"],correct:true,note:"Not the supply, not the tank. It's coming from under the toilet. Pete: \"Wax seal's gone, and something's loose under it. It comes up.\""},
          {label:"Snug the supply nut \"to be safe\"",next:"e7_04",effects:{T:-3,R:-3,P:8},note:"The opposite way, as always. Now it drips from up top too. Pete turns it back a quarter and looks at you for exactly as long as it takes."},
          {label:"Do what Dale's note says: caulk it a third time",next:"e7_04",effects:{R:-8,T:3},hack:true,tip:"caulkE7",hackNote:"The caulk gun comes out. Pete takes it back. \"Caulk on a leak is a leak with a raincoat on. It comes up.\""}]},
e7_04:{who:"The restroom",bg:"taco_restroom",drift:true,text:"Before it comes up, it has to be empty. The supply stop is on the wall behind the toilet. Mrs. Garza, through the door: \"The line is out to the salsa bar.\" Tanner, quietly, to his phone: \"The line is out to the salsa bar.\"",
 choices:[{label:"Close the stop, flush, sponge the bowl and tank dry into a bucket",next:"e7_05",effects:{P:2,T:-2},setFlags:["drained"],correct:true,tip:"toiletDrainE7",note:"Dry bowl, dry tank. Boring is the goal."},
          {label:"The {boy} flushes it with the stop still open",next:"e7_05",effects:{T:-4,R:-3,P:10},setFlags:["drained"],tip:"toiletDrainE7",note:"It refills, cheerfully. Pete closes the stop himself and you start over."},
          {label:"Pull it full: \"it's just water\"",next:"e7_05",effects:{P:12,R:-5},setFlags:["drained","slosh"],tip:"toiletDrainE7",note:"It is not just water. It sloshes onto Tanner's very white sneakers. He films it, then he films his shoes, then he goes outside to stand in the sun for a while."}]},
e7_05:{who:"The restroom",bg:"taco_restroom",drift:true,text:"Nuts off the closet bolts. Pete squats at the bowl: \"Straight up, together, onto the cardboard. Don't twist it.\" Tanner, phone up: \"Can I help lift?\"",
 variants:[{if:{flags:["noCam"]},text:"Nuts off the closet bolts. Pete squats at the bowl: \"Straight up, together, onto the cardboard. Don't twist it.\" Tanner, both hands free for once: \"Can I help lift?\""}],
 choices:[{label:"Lift it straight up together and set it on the cardboard",next:"e7_06",effects:{R:3,T:-1},correct:true,tip:"liftE7",note:"Straight up, straight over, down on the cardboard. The old wax stays on the horn where it belongs."},
          {label:"Let Tanner lift, phone in his teeth",next:"e7_06",effects:{T:-3,P:6},tip:"liftE7",note:"Pete stops it a half inch off the floor: \"Phone down, then hands.\" The phone goes in a pocket. Then it's a good lift."},
          {label:"Rock it off sideways, it's quicker",next:"e7_06",effects:{P:10,T:-2},setFlags:["waxMess"],tip:"liftE7",note:"It comes off. So does the wax, across three tiles in a long amber streak. That's ten minutes of scraping nobody had planned."}]},
e7_06:{who:"The restroom",bg:"taco_restroom_pulled",drift:true,onEnter:["daleNote2"],text:"The reveal. Two crushed wax rings, stacked. One ear of the closet flange snapped clean off. And The Smell, which arrives all at once, like a relative. Pete stuffs a rag in the open flange to hold back the sewer gas. Tanner: \"Can we call the rag Kevin?\" Pete, very quietly: \"There's only one Kevin.\" Beat. \"...Fine.\" Stuck to the crushed wax: Dale's note. \"JUST STACK ANOTHER RING ON TOP. —D.\"",
 choices:[{label:"Write \"RAG IN FLANGE\" on masking tape and stick it on the tank",next:"e7_07",effects:{R:3},setFlags:["ragNoted"],correct:true,tip:"ragFlangeE7",note:"The {boy} writes it in marker, big, and sticks it on the tank lid. Pete reads it. \"Good note.\" He means it."},
          {label:"\"I'll remember the rag.\"",next:"e7_07",effects:{T:2},tip:"ragFlangeE7",note:"You will absolutely remember the rag."},
          {label:"Do what Dale's note says: stack another ring on top",next:"e7_07",effects:{R:-8,T:2},hack:true,tip:"waxRingE7",hackNote:"You hold up a new wax ring over the old two. Pete: \"That's not a seal. That's a sandwich.\" The ring goes back in the box."}]},
e7_07:{who:"The restroom",bg:"taco_restroom_pulled",drift:true,onEnter:["daleNote3"],text:"Scrape the old wax, then the flange. One ear's gone. On the good ear, in pencil: \"ONE EAR IS PLENTY. —D.\" Tanner: \"I saw a video where you just glue the toilet down. No bolts. Is that a hack?\"",
 choices:[{label:"Scrape it clean; Pete repairs the flange with a repair ring anchored to the slab",next:"e7_08",effects:{T:-4,R:4,P:3},setFlags:["flangeFixed"],correct:true,tip:"flangeE7",note:"Stainless repair ring over the broken ear, anchored down into the slab, new bolt slots both sides. Pete: \"Now it's got two ears again.\"",
           noteAlt:{if:{notFlags:["askedDetails"]},text:"Nobody packed the flange kit. Pete walks out to the truck for the repair ring himself, comes back, and anchors it down into the slab over the broken ear. New bolt slots both sides. \"Now it's got two ears again.\""}},
          {label:"Bolt it to the one good ear",next:"e7_08",effects:{T:2},setFlags:["rocks"],tip:"flangeE7",note:"It's quick. It's also exactly what Dale's pencil said."},
          {label:"Try Tanner's hack: glue it down, no bolts",next:"e7_08",effects:{R:-4,T:-3,P:8},setFlags:["flangeFixed","glueClip"],tip:"boltsE7",note:"Pete: \"No.\" He repairs the flange with the ring anyway, anchored to the slab. But Tanner already has \"glue it down\" on camera, and it sounds like the plumber said yes.",
           noteAlt:{if:{flags:["noCam"]},text:"Pete: \"No.\" He repairs the flange with the ring anyway, anchored to the slab. Tanner says it out loud to nobody, so at least it isn't on camera."}}]},
e7_08:{who:"On camera",bg:"taco_restroom_pulled",drift:true,text:"Tanner swings the gimbal around to Pete: \"Real quick, for the people. Is stacking two wax rings a hack?\"",
 variants:[{if:{flags:["noCam"]},text:"Tanner, phone in his pocket, asks anyway: \"Real quick. Is stacking two wax rings a hack?\""}],
 choices:[{label:"Pete explains, on camera: one ring, and a thicker ring or an extender if the flange sits low",next:"e7_09",effects:{R:5,T:-3},setFlags:["corrected"],requires:{notFlags:["noCam"]},lockHint:"no phones",correct:true,tip:"waxRingE7",note:"Pete, polite, brief and correct, like the camera is a customer: \"One ring. If the flange sits low, a thicker ring or an extender, whatever the toilet maker says. Never two.\" Tanner: \"That's the whole video.\"",
           noteAlt:{if:{flags:["glueClip"]},text:"Pete, polite, brief and correct: \"One ring. If the flange sits low, a thicker ring or an extender, whatever the toilet maker says. Never two. And you don't glue a toilet down. It bolts to the flange.\" Tanner: \"Okay, that fixes my glue clip.\""}},
          {label:"\"No comment.\"",next:"e7_09",effects:{T:2},note:"Tanner films three seconds of Pete saying \"no comment\" and two seconds of the flange. It's not a great video."},
          {label:"Let the {boy} answer: \"Two is twice as good\"",next:"e7_09",effects:{R:-6},setFlags:["badClip"],requires:{notFlags:["noCam"]},lockHint:"no phones",tip:"waxRingE7",note:"The {boy} looks right into the lens: \"Two is twice as good.\" Pete closes his eyes. Tanner: \"Oh, that's gonna do numbers.\""}]},
e7_09:{who:"The alley",bg:"alley_van",drift:true,text:"Out back by the van. Pete: \"Youngster. One wax ring and two closet bolts.\" Mrs. Garza, from the back door: \"The line is past the napkins.\"",
 choices:[{label:"The {boy} reads the list back, then runs",next:"e7_10",effects:{T:-2,R:2},setFlags:["listBack"],correct:true,note:"\"One wax ring, two closet bolts.\" He comes back with one wax ring and two closet bolts. Pete checks twice anyway."},
          {label:"Tanner goes with the {boy} and reads the box labels",next:"e7_10",effects:{T:-2,R:2},setFlags:["nephewFetched"],requires:{notFlags:["noCam"]},lockHint:"no phones",correct:true,note:"Tanner reads every label out loud for the video: \"Wax ring, standard. Closet bolts, brass.\" Right parts. The {boy} carries them like a ring bearer."},
          {label:"Send the {boy} on his own, no list",next:"e7_10",vanRun:true,note:"The {boy} jogs off."},
          {label:"Pete goes himself",next:"e7_10",effects:{T:-5,P:6},note:"Right parts, every time. The journeyman's knees file a complaint on the way back."}]},
e7_10:{who:"The restroom",bg:"taco_restroom_pulled",drift:true,text:"Time to set it. Flange solid, new ring in the box, toilet on the cardboard. Kevin is still in the flange, doing his job. Mrs. Garza, through the door: \"Ten-forty.\"",
 variants:[{if:{flags:["ragNoted"]},text:"Time to set it. Flange solid, new ring in the box, toilet on the cardboard. On the tank lid, in the {boy}'s marker: RAG IN FLANGE. Kevin is still in the flange, doing his job. Mrs. Garza, through the door: \"Ten-forty.\""}],
 choices:[{label:"Rag out (\"Kevin retires\"), flange clear, one new ring, set it straight down",next:"e7_11",effects:{R:4,T:-3},setFlags:["ragOut"],correct:true,tip:"ragFlangeE7",note:"Kevin comes out. Flange clean. One ring on the horn, and the bowl goes straight down onto the bolts. Pete: \"Kevin's retiring. Don't make it weird.\""},
          {label:"\"Fast. It's the lunch rush.\"",next:"e7_11",effects:{P:-3,T:-4,R:-2},setFlags:["ragOut"],showIf:{flags:["ragNoted"]},note:"Pete grabs the bowl, sees the tape on the tank lid: RAG IN FLANGE. \"...Hold on.\" The rag comes out. Then it's fast."},
          {label:"\"Fast. It's the lunch rush.\"",next:"e7_11",effects:{P:-3},setFlags:["ragIn"],showIf:{notFlags:["ragNoted"]},note:"Ring on, bowl down, fast. Nobody says the word \"rag.\" Somewhere under the toilet, Kevin is still on the clock."},
          {label:"Do what Dale did: two rings \"for luck\"",next:"e7_11",effects:{R:-8,T:-2},setFlags:["ragOut","daleNote4"],showIf:{dalehacks:">=1"},hack:true,tip:"waxRingE7",hackNote:"Dale's note on the box: \"TWO FOR LUCK.\" Pete: \"One ring.\" The rag comes out. One ring goes on. The other goes back in the box."}]},
e7_11:{who:"The restroom",bg:"taco_restroom",drift:true,text:"It's down. Now level and snug. The floor's a little out, so the bowl wants to tip a hair toward the door.",
 choices:[{label:"Plastic shims under the low side, then snug the bolts evenly, side to side",next:"e7_12",effects:{R:3,T:-3},setFlags:["level"],correct:true,tip:"snugE7",note:"Level bubble dead center. Snug, snug, snug. It doesn't move when Pete leans on it."},
          {label:"The {boy} cranks the bolts down hard",next:"e7_12",effects:{T:-4,R:-4,P:8},setFlags:["overTight"],tip:"snugE7",note:"Pete's hand lands on the wrench before the china cracks: \"Snug. Not mad at it.\" He backs them off and redoes it even."},
          {label:"Do what Dale did: shim it with a yogurt-bucket lid",next:"e7_12",effects:{R:-8,T:2},setFlags:["level","daleNote5"],showIf:{dalehacks:">=1"},hack:true,tip:"snugE7",hackNote:"A blue yogurt-bucket lid, cut into a wedge, with \"SHIM —D.\" on it. Pete swaps in the real shims without comment. The lid goes to Tanner, who wants it for the video."},
          {label:"\"It's fine.\"",next:"e7_12",effects:{T:3},setFlags:["rocks"],tip:"snugE7",note:"It is fine, if you don't sit on it."}]},
e7_12:{who:"The restroom",bg:"taco_restroom",drift:true,text:"Supply back on, tank filling. Test. Taped to the wall by the stop, in Dale's handwriting: \"IF IT DON'T LEAK TODAY IT WON'T LEAK. —D.\"",
 variants:[{if:{dalehacks:"<2"},text:"Supply back on, tank filling. Test. There's a note taped by the stop in Dale's handwriting. Pete peels it off and pockets it before you can read it twice."}],
 choices:[{label:"Flush it three times with a dry paper towel at the base, then check the supply",next:"e7_13",effects:{T:-3,P:2},setFlags:["tested"],correct:true,tip:"testFlushE7",note:"Three flushes. The towel stays dry at the base and at the supply. Pete: \"Dry?\" You: \"Dry.\""},
          {label:"Tanner flushes it for the video while the {boy} watches the base",next:"e7_13",effects:{T:-2,P:3},setFlags:["tested","nephewFlush"],requires:{notFlags:["noCam"]},lockHint:"no phones",correct:true,tip:"testFlushE7",note:"Tanner flushes, three times, with narration. The {boy} lies on the tile with a paper towel at the base like he's listening for a heartbeat. Dry."},
          {label:"\"Looks good from here.\"",next:"e7_13",effects:{T:3},tip:"testFlushE7",note:"It does look good. From the doorway."},
          {label:"Do what Dale's note says: \"if it don't leak today...\"",next:"e7_13",effects:{T:4,R:-8},showIf:{dalehacks:">=2"},hack:true,tip:"testFlushE7",hackNote:"Pete: \"That's not a test. That's a horoscope.\""}]},
e7_13:{who:"The alley",bg:"alley_van",text:"Pack out. Old wax, old bolts, Kevin, cardboard, and a mop bucket. Behind the shop the alley is hot and smells like carnitas, which is a big improvement.",
 choices:[{label:"Bag the old wax and the rag, mop the restroom, CLOSED sign down",next:"e7_14",effects:{R:4,T:-2},setFlags:["cleanup"],correct:true,note:"Restroom's cleaner than when you came. The CLOSED sign comes down at 10:52."},
          {label:"Old wax ring into the shop's kitchen trash",next:"e7_14",effects:{T:2,R:-4},note:"Mrs. Garza finds it in her kitchen trash ten minutes later. She doesn't say anything. She doesn't have to."},
          {label:"Tanner posts his raw clip from the alley, right now",next:"e7_14",effects:{T:1},setFlags:["postedRaw"],tip:"cameraE7",note:"Tanner posts it raw. Unedited. From the alley. He refreshes it four times before you reach the door.",
           labelAlt:{if:{flags:["noCam"]},text:"Tanner posts a selfie with the van from the alley, right now"},noteAlt:{if:{flags:["noCam"]},text:"Tanner posts a selfie with the van. Caption: \"plumbing.\" It's honestly fine."}}]},
e7_14:{who:"Mrs. Garza",bg:"taco_dining_remodel",resolve:true,text:GARZA+" Back in the dining room, Mrs. Garza counts the lunch line with one finger. Rick, from the ladder: \"Seen it a million times.\" Tanner hovers with his phone. Pete pulls out the invoice pad.",
 choices:[{label:"Itemize it with a tip sheet, and check Tanner's clip before he posts it",next:"resolve",effects:{R:3},setFlags:["reviewedClip"],correct:true,tip:"cameraE7",note:"Pete watches the clip twice and cuts one part. Tanner: \"Was that the part with the Youngster?\" Pete: \"That was the part with the Youngster.\""},
          {label:"Add the trauma fee, payable in tacos",next:"resolve",effects:{T:-5,R:2},requires:{R:">=60"},lockHint:"Reputation 60+",note:"Line item: \"Trauma fee (The Smell).\" Mrs. Garza reads it, nods, and pays it in tacos. Fair."},
          {label:"Let the {boy} write the invoice",next:"resolve",effects:{R:-4,T:2},note:"Line one: \"1 horchata.\" Line two: \"toilet (fixed).\" Mrs. Garza laughs out loud for the first time all morning."}]}
},
endings:{
e7_endDale:{end:true,card:"card_endDoubleRingE7.png",cardX:53,scoreMult:0.5,tag:"Dale's Double Ring",hackRecap:true,text:"Caulk, two rings, and a yogurt-lid shim. It rocks like a boat on a lake. Dale texts a thumbs-up. Tomorrow Pete brings you back before opening to pull it, scrape it, and do it right, and he stays on his knees on that tile the whole time, on his own time.",endTip:"A hack hides a leak. It doesn't fix it. Call a licensed plumber.",whyLicensed:WHY},
e7_endRush:{end:true,card:"card_endLunchRushE7.png",cardOverlay:"card_endLunchRushE7_text.png",cardX:53,fail:true,scoreMult:0.5,tag:"Lunch Rush",text:"The line reaches the restroom door. Mrs. Garza tapes up OUT OF ORDER and sends everyone to the gas station down the road. Tanner films the line leaving. Pete: \"We'll be done by two, Mrs. Garza.\" She doesn't say anything. She doesn't have to.",endTip:"Plan the job before the rush: stop closed, bowl dry, parts on hand. Call a licensed plumber.",whyLicensed:WHY},
e7_endKevinLives:{end:true,card:"card_endKevinLivesE7.png",cardX:53,good:true,tag:"Kevin Lives",text:"The first test flush comes right back up over the rim and onto Tanner's very white sneakers. Pete doesn't even look surprised. \"Kevin's in the flange.\" The toilet comes back up, Kevin comes out, and you set it all again with a new ring.",
 variants:[{if:{notFlags:["tested"]},text:"Nobody tested it. At 11:05 the first customer of the lunch rush flushes, and it comes right back up over the rim. Mrs. Garza's face says everything. Pete: \"Kevin's in the flange.\" The toilet comes back up, Kevin comes out, and you set it all again with a new ring while the line watches."}],
 endTip:"The rag comes out before the toilet goes back on, every time. Call a licensed plumber.",whyLicensed:WHY},
e7_endRocking:{end:true,card:"card_endRockingE7.png",cardX:53,good:true,tag:"Rocking Chair",text:"It looked fine. A week later Mrs. Garza calls: it's rocking again, and the grout at the base is wet. Pete: \"Tomorrow we do it right, Youngster.\"",endTip:"Bolt it to a solid flange or it rocks and breaks the seal. Call a licensed plumber.",whyLicensed:WHY},
e7_endViral:{end:true,card:"card_endViralE7.png",cardOverlay:"card_endViralE7_text.png",cardX:53,good:true,tag:"Viral for the Wrong Reasons",text:"The toilet's fine. Tight, level, dry. But Tanner's clip has 400K views, and in it a plumbing company looks like it's saying the hack is okay. Pete is in it. Mr. Hollis has seen it. Pete: \"Next time, Youngster, we watch the video before it goes up.\"",
 variants:[{if:{flags:["badClip"]},text:"The toilet's fine. Tight, level, dry. But Tanner's \"two rings = twice as good\" clip has 400K views, and Pete is in the background of it, closing his eyes. Mr. Hollis has seen it. Pete: \"Next time, Youngster, we watch the video before it goes up.\""}],
 endTip:"Never post a hack the plumber didn't sign off on. Call a licensed plumber.",whyLicensed:WHY},
e7_endOutOfOrder:{end:true,card:"card_endOutOfOrderE7.png",cardOverlay:"card_endOutOfOrderE7_text.png",cardX:53,good:true,tag:"Out of Order",text:"It works. Mrs. Garza believes it works. She keeps the OUT OF ORDER sign up anyway, until Pete comes back Thursday to watch it flush in front of her.",
 variants:[{if:{notFlags:["tested"]},text:"It probably works. Nobody watched it flush. Mrs. Garza keeps the OUT OF ORDER sign up until Pete comes back Thursday to test it in front of her. Pete: \"Thursday, Youngster. Bring the paper towels.\""}],
 endTip:"Test it before you call it done: flush it and check the base dry. Call a licensed plumber.",whyLicensed:WHY},
e7_endLicensed:{end:true,card:"card_endLicensedE7.png",cardX:53,good:true,tag:"Licensed Lesson",text:"Tight, level, dry, and done by 10:55. Mrs. Garza pays and sends tacos for the crew. Tanner points the gimbal at Pete one last time. Pete, to the camera, polite and brief: \"Licensed plumber. That's the whole hack.\"",endTip:"One ring, a solid flange, bolts snug and level, then test it. Call a licensed plumber.",whyLicensed:WHY},
e7_endKevinRetire:{end:true,bonus:true,card:"card_endKevinRetireE7.png",cardOverlay:"card_endKevinRetireE7_text.png",cardX:53,good:true,tag:"Kevin's Retirement",text:"Every call by the book: the clip corrected on camera, Tanner reading the labels, Tanner's test flush, one ring, a solid flange, and the rag out before the bowl went down. So in the alley, Kevin gets a proper send-off. Pete holds the rag over the dumpster: \"He held back the sewer gas so we didn't have to.\" Tanner films it in slow motion. The {boy} salutes with the wrong hand. Inside, Mrs. Garza frames Dale's crushed double wax ring over the register with a caption: WHAT NOT TO DO. Pete's invoice has one extra line: \"Trauma fee: paid in tacos.\"",endTip:"Rag out before it's set. One wax ring on a solid flange. Call a licensed plumber.",whyLicensed:WHY}
}
});
})();
