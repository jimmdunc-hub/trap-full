// TRAP FULL — Episode 6: "Catty-Corner". Data only (schema 1); engine is index.html.
// Spec: design/episodes/ep6-plan.md + ep6-catty-corner-draft.md v2 (Piquin in Dev's chat, Nov 29 2026: "Build ep6"). Built on feature/ep6; not merged, not published.
// Canon: Pete is a licensed journeyman under master plumber Mr. Hollis (story bible, Nov 11). The Youngster is a registered apprentice working under Pete's direct supervision.
// Meters: the Pressure slot is relabeled Grime for this episode only (Ep5 relabeled T the same way). Grime >= 100 at any time = Mud Man (failEnding).
//  Drift: e6_04..e6_12 add +4 Grime on entry, +3 with coveralls (driftAlt). Dale: 5 hacks placed, the 3rd ends it on the spot (hackChain).
// Code cites checked against the model code text before build (Nov 29 2026; Texas cities adopt UPC or IPC):
//  IPC 2021 407.2 (tub waste outlet >= 1-1/2 in, watertight stopper) ok; UPC 2021 409.2 (tub waste outlet + tailpiece >= 1-1/2 in, approved stopper or strainer) ok;
//  IPC 2021 405.8.1 + UPC 404.2 (overflow connects on the inlet/fixture side of the trap) ok; slip-joint access is IPC 2021 405.9 (NOT 405.8, that's overflows) and UPC 402.10 ok;
//  trap seal 2-4 in IPC 1002.4 / UPC 1005.1 (rough-in-code-verification.md); Texas apprentice = Occupations Code 1301.002(6) (registered with TSBPE, direct supervision of a licensed plumber).
//  Sealant guidance is manufacturer guidance, not code, and the tip says so by not citing code.
// Orangeburg card: generic "ORANGEBURG" label by default (Piquin's standing rule: no brand names on art). The plan's brand exception came by relay only.
//  ORANGEBURG_BRAND_TEXT=true: Piquin chose (Dev's chat, Nov 29) to show the real label "ORANGEBURG Silver-Max 100" on the Orangeburg bonus card.
//  That is a deliberate exception to the no-brand-names-on-art rule for THIS CARD ONLY (card overlay + card text). The e6_06 scene pipe overlay
//  and the scene note stay generic ("ORANGEBURG").
// Logo: the teardrop PlumbPetin mark (brandMark, Art's Ep6 props, the Hatch Run van). Ep1-5 got it too (Piquin, Nov 29).
// Release: Nov 30, 2026, 08:00 CT (episodes/index.js); before that it is locked live and ?dev=1 plays it.
(function(){
const ORANGEBURG_BRAND_TEXT=true; // Piquin's call (Nov 29): real label on the bonus card only.
const OB_LABEL="ORANGEBURG"; // scene note: always generic (the brand exception is the card only)
const OB_CARD_OV=ORANGEBURG_BRAND_TEXT?"card_orangeburg_text.png":"card_orangeburg_text_generic.png";
const OB_LINE_OV="prop_orangeburg_line_text_generic.png"; // scene pipe overlay: always generic
const OB_PIPE=ORANGEBURG_BRAND_TEXT?"A later company reused the Orangeburg name on a gray plastic water pipe called Silver-Max":"A later company reused the Orangeburg name on gray plastic water pipe";
function spr(file,n,w,h,s,f,alt){const kf={2:"p2",3:"k3",4:"p4"}[n];
 const pos=(typeof f==="number"&&n>1)?(f/(n-1)*100)+"% 0":"0 0";
 const anim=(typeof f!=="number"&&kf)?";animation:"+kf+" "+(n*0.3)+"s steps("+n+") infinite":"";
 return '<span role="img" aria-label="'+(alt||"")+'" style="display:inline-block;vertical-align:middle;width:'+(w*s)+'px;height:'+(h*s)+'px;background-image:url(assets/img/'+file+');background-size:'+(n*100)+'% 100%;background-position:'+pos+';image-rendering:pixelated'+anim+'"></span>';}
const DARLENE=spr("portrait_darlene.png",1,32,32,2,undefined,"Darlene, dispatch");
const ODELL=spr("portrait_odell.png",1,32,32,2,undefined,"Mr. Odell");
const SANTO=spr("santo_hatch.png",2,48,64,1,0,"El Santo de Petin kneeling at the hatch")+" "+spr("portrait_santo.png",1,32,32,2,undefined,"El Santo de Petin");
const TOAST='<span role="img" aria-label="You are now 4% crawlspace" style="display:inline-block;vertical-align:middle;width:180px;max-width:100%;aspect-ratio:180/22;background:url(assets/img/ui_toast_crawlspace_text.png),url(assets/img/ui_toast_crawlspace.png);background-size:100% 100%;image-rendering:pixelated"></span>';
const WHY="The licensed plumber answers for the job being safe and to code. In Texas an apprentice is registered with the state plumbing board and works under a licensed plumber's direct supervision.";
const br="<br>";
// stage helpers (320x180 stage px): Youngster crawl strip 6x48x48 (0 crawl, 1 crawl, 2 reach, 3 hold, 4 phone in teeth, 5 penlight)
const BOY=(fr,x,y)=>[{if:{flags:["coveralls"]},ov:["boy_crawl_coveralls.png",x,y,48,48,fr,6]},{if:{notFlags:["coveralls"]},ov:["boy_crawl_shirt.png",x,y,48,48,fr,6]}];
const LAMP=[{if:{flags:["headlamp"]},ov:["fx_headlamp_cone.png",0,0,320,180,0,1]},{if:{flags:["noHeadlamp"]},ov:["fx_headlamp_spot.png",0,0,320,180,0,1]}];
registerEpisode({
id:"ep06",title:"Catty-Corner",week:6,schema:1,release:"2026-11-30T08:00-06:00", // Must match episodes/index.js.
start:{scene:"e6_01",P:10,R:50,T:60,flags:{}},
meters:["P","R","T"],
meterLabels:{P:"Grime",T:"Mr. Odell's patience"},
meterIcons:{P:"fx_grime.png"},
brandMark:"mark_plumbpetin_teardrop.png",
uiSkin:"ep3",
chipLabels:{P:"Grime",R:"Rep",T:"Patience"},
bgCaptions:{van_stage:"The van",tub:"Mr. Odell's bath",tub_pov_e6:"Mr. Odell's tub",hatch_closet:"Back bedroom closet",crawl_dirt:"Under the house",crawl_route:"Under the house",crawl_joists:"Under the tub"},
codeTip:"tubWasteE6",
thumb:"assets/img/thumb_ep06.png",
hackThreshold:3,
hackChain:{panel:"e6_endDale",threshold:3}, // Dale's 3rd hack ends it on the spot (Ep0 h_chain pattern)
resultFrame:{src:"assets/img/result_frame_1200x675.png",window:[42,42,701,413]},
art:["bg_van_stage.png","bg_tub_pov_e6.png","bg_hatch_closet.png","bg_hatch_closet_text.png","bg_crawl_dirt.png","bg_crawl_route.png","bg_crawl_joists.png",
 "boy_crawl_coveralls.png","boy_crawl_shirt.png","pete_kneel_tub.png","pete_hatch_shoulder.png","odell.png","odell_tub-v2.png","bg_tub.png","portrait_odell.png","npc_possum.png","npc_scorpion.png","santo_hatch.png","portrait_santo.png","portrait_darlene.png",
 "fx_headlamp_cone.png","fx_headlamp_spot.png","fx_headlamp_small.png","fx_pete_eye.png","fx_grime.png","ui_toast_crawlspace.png","ui_toast_crawlspace_text.png",
 "prop_putty_ring.png","prop_pvc_shoe.png","prop_pvc_shoe_cracked.png","prop_gasket.png","prop_ptfe_tape.png","prop_plastic_sealant.png","prop_metal_dope_tube.png","prop_splice.png","prop_tape_on_nail.png",
 "prop_hacksaw_pp.png","prop_pliers_pp.png","prop_orangeburg_line.png","prop_orangeburg_line_text.png","prop_orangeburg_line_text_generic.png","prop_sticky_note.png",
 "card_orangeburg.png","card_orangeburg_text.png","card_orangeburg_text_generic.png","mark_plumbpetin_teardrop.png","thumb_ep06.png",
 "card_endDaleE6.png","card_endMudE6.png","card_endRound2E6.png","card_endWeepE6.png","card_endTowelE6.png","card_endCattyE6.png","card_endRinseE6.png"],
sprites:{boy:{idle:"boy_idle.png",drink:"boy_drink.png",frames:2,w:40,h:60}},
collectible:{id:"orangeburgCard",name:"Orangeburg bonus card",sprite:"card_orangeburg",overlay:OB_CARD_OV,scene:"e6_06",choice:0,
 atEnd:{flag:"orangeburgSeen",notEndings:["e6_endDale"]}, // earned on any ending except Dale's Glob, only after reading the line by headlamp
 card:"card_orangeburg.png",cardOverlay:OB_CARD_OV,
 cardText:"The gray water line under the house isn't the old black \"tar-paper\" Orangeburg sewer pipe; that New York plant closed in the early 1970s. "+OB_PIPE+", made of polybutylene. Polybutylene was put in houses from the late 1970s into the mid-1990s, and chlorine in the water can make it brittle. A national class-action settlement paid to replace a lot of it, but that claims window closed in 2009, and the pipe is still in crawlspaces."+br+"<b>Tip:</b> Polybutylene needs fittings made for it. A patch only buys time, and the real fix is a replumb. Call a licensed plumber."},
counters:[
 {id:"housesSettle",label:"\"Houses settle\"",flags:["hs1","hs2","hs3","hs4"]},
 {id:"sirPinchy",label:"Sir Pinchy sightings",flags:["pinchy04","pinchy10"],allText:"Twice in one run. He likes you."},
 {id:"daleNotes",label:"Dale notes found",flags:["daleNote1","daleNote2","daleNote3","daleNote4","daleNote5"]}],
tips:{
 crawlCritterE6:"Crawlspaces in Texas can have scorpions and spiders: gloves on, sleeves down, shake out gloves and boots, and look before your hand goes down. If someone gets stung and feels sick, get medical help. Leak under the house? Call a licensed plumber.",
 wiresE6:"Treat every wire under a house as live. Don't touch, move or tape a hanging wire or an open splice; go around it, tell the person in charge, and keep everyone away from it. Call a licensed electrician.",
 trapWaterE6:"There's always water in a trap; that's its job. The trap seal is 2 to 4 inches deep by code (IPC 1002.4, UPC 1005.1), so put a bucket under it before anything gets loosened. Call a licensed plumber.",
 squareCutE6:"Pipe gets cut square and deburred so the new fitting seats all the way; a crooked cut leaks. Call a licensed plumber.",
 sealantE6:"Thread sealant goes on the male threads; on this tub drain, that's the flange that screws down into the shoe. Into a PVC shoe, use PTFE tape or a thread sealant rated for plastic, never both on one joint, and don't overtighten. Some pipe dopes made for metal can crack PVC. Call a licensed plumber.",
 siliconeE6:"Silicone smeared around a cracked drain from up top hides the leak; it doesn't fix it. The cracked part gets cut out and replaced. Call a licensed plumber.",
 slipJointE6:"A rubber coupling and a hose clamp over a cracked drain shoe isn't a repair; the cracked part gets cut out and replaced. Where a tub drain does use slip joints, they have to stay reachable: a concealed slip joint needs an access panel or space at least 12 inches across (IPC 405.9, UPC 402.10). Call a licensed plumber.",
 liveLineE6:"Never cut a water line you weren't sent to cut. Old gray polybutylene line needs fittings made for it, and replacing it is planned work with the water off. Call a licensed plumber.",
 holdE6:"The rubber gasket under the tub does the sealing on the Youngster's side. The shoe goes up straight and the gasket sits flat, or it pinches, rolls and leaks. Call a licensed plumber.",
 testRunE6:"After a repair, run water and check every joint for drips before you call it done. On a tub, fill it to the overflow and watch it drain from below. Call a licensed plumber.",
 tubWasteE6:"A tub drain seals with a rubber gasket under the tub and a putty ring (or sealant, if the tub maker says so) under the flange, and it gets tested by filling to the overflow and draining while someone watches below. Tub waste outlets are at least 1-1/2 inches (IPC 407.2, UPC 409.2), and the overflow connects on the fixture side of the trap (IPC 405.8.1, UPC 404.2). Call a licensed plumber."
},
failEnding:"e6_endMud",
driftAmount:4,
driftText:TOAST+" (+4 Grime)",
driftAlt:{if:{flags:["coveralls"]},amount:3,text:"You are now 3% crawlspace. The coveralls took the other 1%. (+3 Grime)"},
santo:{chance:0.07,meter:"R",amount:3,enter:["e6_12"],if:{flags:["cutSquare","straightHold"],notFlags:["crooked"]},
 text:SANTO+" At the far end, the hatch light frames El Santo de Petin, patron of Mission San Petin, kneeling politely so he can see under the house. He holds a sprig of chile petín, and a plain halo ring floats over his head. He watches you crawl the whole length of the house and nods once. You offer him the water bottle from the kit. He takes a sip, smiles, and he's gone. Up top, Pete never stopped wiping down the tub."},
resolveCallback:{unlessFlag:"tested",R:-10,text:"Nobody watched it drain. Pete knows it. (−Rep)"},
resolve:[
 {if:{dalehacks:">=3"},to:"e6_endDale"},
 {if:{P:">=100"},to:"e6_endMud"},
 {if:{flags:["tested","crooked"]},to:"e6_endRound2"},
 {if:{flags:["crooked"]},to:"e6_endWeep"},
 {if:{any:[{P:">=75"},{T:"<30"},{R:"<42"},{notFlags:["tested"]},{flags:["wireIgnored"]}]},to:"e6_endTowel"},
 {if:{flags:["wireReported","sealFirstTry","straightHold","tested","orangeburgSeen"],notFlags:["wireIgnored","crooked"],dalehacks:"0",R:">=50",T:">=33"},to:"e6_endRinse"},
 {to:"e6_endCatty"}],
vanRunLines:{pepperHighR:2,pepperHighNote:"Pete takes the shoe without looking and says, \"Good hands.\" "}, // Hatch Run (Pepper Run) high-score bonus only; Ep6 has no van-run roll
stage:{kevin:false,water:"none",peteHide:true,whoHigh:["e6_03","e6_13"],// keep the speaker label top-right so it doesn't cover Pete at the hatch
 
 overlays:{e6_03:["bg_hatch_closet_text.png",0,0,320,180],e6_13:["bg_hatch_closet_text.png",0,0,320,180],
  e6_06:{variants:[{if:{flags:["headlamp"]},ov:[OB_LINE_OV,60,40,200,14]}],ov:null}},
 decor:{
  e6_01:[["boy_idle.png",200,112,40,60,-1,2]],
  e6_02:[["pete_kneel_tub.png",230,122,48,52,-1,2],["prop_pvc_shoe_cracked.png",30,140,32,32,0,1],["prop_sticky_note.png",280,20,16,16,0,1]],
  e6_03:[["pete_hatch_shoulder.png",180,128,64,48,-1,2],["odell.png",40,112,48,64,0,2]],
  e6_04:[...LAMP,...BOY(-1,20,128),["npc_scorpion.png",230,150,16,16,-1,2]],
  e6_05:[...LAMP,...BOY(-1,20,128)],
  e6_05b:[...LAMP,["prop_splice.png",210,40,24,24,0,1],["prop_tape_on_nail.png",250,60,24,24,0,1],...BOY(0,40,128)],
  e6_06:[...LAMP,["prop_orangeburg_line.png",60,40,200,14,0,1],["npc_possum.png",220,148,32,24,-1,2],...BOY(0,20,128)],
  e6_07:[["fx_pete_eye.png",145,57,24,14,0,1],["prop_pvc_shoe_cracked.png",146,90,32,32,0,1],...BOY(2,136,132)],
  e6_08:[["prop_hacksaw_pp.png",60,120,48,20,0,1],...BOY(2,136,132)],
  e6_09:[["prop_ptfe_tape.png",40,150,16,16,0,1],["prop_plastic_sealant.png",64,146,16,24,0,1],["prop_metal_dope_tube.png",88,146,16,24,0,1],["prop_pliers_pp.png",240,150,40,24,0,1],...BOY(2,136,132)],
  e6_10:[["prop_gasket.png",152,80,16,8,0,1],{if:{flags:["headlamp"]},ov:["boy_crawl_coveralls.png",136,132,48,48,3,6]},{if:{flags:["noHeadlamp"]},ov:["boy_crawl_shirt.png",136,132,48,48,4,6]},["npc_scorpion.png",200,110,16,16,-1,2]],
  e6_11:[["prop_pvc_shoe.png",144,70,32,32,0,1],...BOY(3,136,132)],
  e6_12:[...LAMP,["npc_possum.png",160,148,32,24,-1,2],...BOY(-1,20,128),{if:{flags:["blessed"]},ov:["santo_hatch.png",250,110,48,64,-1,2]}],
  e6_11b:[["odell_tub-v2.png",40,76,270,85,-1,2]],// Art's odell_tub-v2 (2x 270x85) at 1x on bg_tub; frame -1 animates (eyes shut / singing). Rows 114-160 are bg_tub's own pixels
  e6_13:[["odell.png",40,112,48,64,1,2],["pete_hatch_shoulder.png",180,128,64,48,1,2]]}},
scoring:{parSeconds:660},
verify:{endings:7,decisions:[13,14],excludeFromRange:["e6_endMud","e6_endDale"],
 // picks per decision (0-based choice index): e6_01..e6_13 (+e6_05b on the through-the-wires route). Found and checked by tests/ep6_scripts.js.
 playScripts:[
  {picks:[0,0,0,0,0,0,0,0,0,0,1,0,0]}, // Rinse via Mr. Odell's bath (e6_11 B -> e6_11b picture panel)
  {picks:[0,0,0,0,0,0,0,0,0,0,0,0,0]},      // Rinse Cycle (secret): every by-the-book call, Orangeburg read by headlamp
  {picks:[0,0,0,0,2,0,0,0,0,0,0,0,0,0]},    // Rinse Cycle via the splice scene (froze, reported it)
  {picks:[0,0,0,0,0,0,0,0,0,0,0,0,1]},      // Catty-Corner: hose at the hose bib instead of coveralls-off
  {picks:[0,0,2,0,0,1,0,0,0,2,0,0,1]},      // Catty-Corner on phone light: penlight down the drain hole
  {picks:[0,0,0,0,0,0,0,0,0,0,2,0,0]},      // Towel Line: "looks dry from here" (untested)
  {picks:[0,0,0,0,2,1,0,0,0,0,0,0,0,0]},    // Towel Line: scooted under the splice (wireIgnored)
  {picks:[0,0,1,0,0,0,0,0,0,6,0,0,1]},      // Round Two: shoved it up fast, gasket rolled, caught by the test
  {picks:[0,0,2,0,0,2,0,0,0,1,0,0,1]},      // Round Two after one Dale hack (cut the line): phone in teeth, one-hand hold (crooked)
  {picks:[0,0,0,0,0,1,0,0,0,5,2,0,0]},      // Weep Hole: cross-threaded, nobody watched it drain
  {picks:[0,2,0,1,2,2,2]},                  // Dale's Glob: silicone, TAPE IT, cut the line (3 hacks)
  {picks:[0,0,1,1,0,0,1,1,3,0,1,1]}]},      // Mud Man: no coveralls, webs, duct, sleeve, belly-slide
scenes:{
e6_01:{who:"Darlene (radio)",bg:"van_stage",text:DARLENE+" The van radio crackles. Darlene: \"Petin, Mr. Odell. Tub drain broke, and he says the water's going 'under the house somewhere.' He said 'somewhere' like a threat.\" Pete, licensed journeyman, looks at the address, then at you. \"Pier-and-beam. Sixties. Load up, Youngster.\"",
 choices:[{label:"\"Ask him where the crawlspace hatch is.\"",next:"e6_02",effects:{R:3,T:-2},setFlags:["askedHatch"],correct:true,note:"Darlene: \"He says back bedroom closet. Far corner. He says 'good luck' like a threat too.\""},
          {label:"\"Rolling, Darlene.\"",next:"e6_02",effects:{T:2},note:"Fast start. Nobody knows where the hatch is."},
          {label:"Load the donut bucket \"for the customer\"",next:"e6_02",effects:{T:5,R:-3},note:"Mr. Odell will love the donuts. Pete loves that there's now no room for the shop vac."}]},
e6_02:{who:"Mr. Odell's tub",bg:"tub_pov_e6",onEnter:["daleNote1"],text:ODELL+" White tub, game on the TV down the hall with the sound up. Pete unthreads the old metal drain flange, and the putty ring comes up with it like a gray donut. Underneath, the old threaded shoe is cracked clean through. Pete: \"This ain't Kevin. Kevin had ambition.\" A sticky note on the tub apron, in Dale's handwriting: \"SILICONED IT 2019. —D.\" Pete: \"It's broke underneath. Somebody's going under.\" He looks at you. He looks at himself. \"And it ain't gonna be the journeyman.\"",
 choices:[{label:"\"I'll go, boss.\"",next:"e6_03",effects:{R:5},correct:true,note:"Pete nods. \"Good. I'll be right here. Supervising. Professionally.\""},
          {label:"\"Can we fish it from up here?\"",next:"e6_03",effects:{T:-3,R:-2},note:"Pete: \"It's a floor, Youngster. It doesn't have a back door.\""},
          {label:"Do what Dale did: glob silicone around it from up top",next:"e6_03",effects:{R:-8,T:3},hack:true,tip:"siliconeE6",hackNote:"Pete takes the caulk gun out of your hands and walks it back to the van himself. \"Silicone on a cracked shoe is a leak with a hat on.\""}]},
e6_03:{who:"Back bedroom closet",bg:"hatch_closet",onEnter:["hs1"],
 text:"Back bedroom closet, far corner, catty-corner from the tub: the hatch is under a box marked XMAS 1987. A receipt for industrial yogurt is taped to the box, in Dale's handwriting. Nobody asks. Pete kneels, puts one shoulder in the hatch for a look, and gets the shoulder back out after a short negotiation. \"I used to fit in these. Then I found breakfast tacos and job security.\" Beat. \"Houses settle.\" Then, serious: \"Three feet. Sewer pipe across the middle and a wire hanging. Don't touch any wire. <em>Any</em> wire. If one looks wrong, you go around it and tell me.\" Mr. Odell, from the doorway: \"Take your time, son. Not too much of it.\"",
 variants:[{if:{notFlags:["askedHatch"]},text:"Nobody asked where the hatch was. You check the hall closet (vacuum, coats, a bowling ball), then the laundry (no). Mr. Odell finally points: back bedroom closet, far corner, catty-corner from the tub, under a box marked XMAS 1987. A receipt for industrial yogurt is taped to the box, in Dale's handwriting. Nobody asks. Pete kneels, puts one shoulder in the hatch for a look, and gets the shoulder back out after a short negotiation. \"I used to fit in these. Then I found breakfast tacos and job security.\" Beat. \"Houses settle.\" Then, serious: \"Three feet. Sewer pipe across the middle and a wire hanging. Don't touch any wire. <em>Any</em> wire. If one looks wrong, you go around it and tell me.\""}],
 choices:[{label:"Dressed for it: coveralls, headlamp, kneepads, orange gloves",next:"e6_04",effects:{R:3,T:-3},setFlags:["coveralls","headlamp"],correct:true,note:"Suited up. Then Pete: \"Shoe and gasket?\" Still in the van. You run the side yard and pass them in through the back-bedroom window to Pete's open hand. \"Now you're dressed for it.\""},
          {label:"Headlamp and gloves, skip the coveralls: \"It's three feet, how bad\"",next:"e6_04",effects:{T:2},setFlags:["headlamp"],note:"Pete: \"How bad. Okay.\" He says it like he's writing it down."},
          {label:"Phone light in your teeth, gloves on your feet \"for the crawlspace\"",next:"e6_04",effects:{T:3,R:-4},setFlags:["noHeadlamp"],note:"Pete makes you move the gloves to your hands. The phone stays in your teeth. \"Bite down, Youngster. You drop it, it's the possum's now.\""}]},
e6_04:{who:"Under the house",bg:"crawl_dirt",drift:true,text:"You drop in. It's tall for a crawlspace: you can almost crawl with dignity. Almost. Webs everywhere. Something with a tail goes <em>tik-tik-tik</em> along a joist. Pete, through the floor: \"I'd tell you it's roomy, but I can't confirm.\"",
 choices:[{label:"Shake out the gloves, look before every hand goes down, clear webs with a stick",next:"e6_05",effects:{P:2,T:-2},setFlags:["scorpCheck"],correct:true,tip:"crawlCritterE6",note:"Slow and boring. Boring is the goal."},
          {label:"Go face-first through the webs",next:"e6_05",effects:{P:8,T:2,R:-2},tip:"crawlCritterE6",note:"You now have a web mustache. It has a tenant."},
          {label:"\"They're more scared of me\": reach in blind",next:"e6_05",effects:{P:4,R:-4,T:-4},setFlags:["pinchy04"],tip:"crawlCritterE6",note:"A scorpion strolls onto your glove, looks at you, and strolls off. Nobody gets stung. You name him Sir Pinchy. Pete waits for you to breathe again."}]},
e6_05:{who:"Under the house",bg:"crawl_route",drift:true,text:"The route. The old sewer pipe runs across your path at chest height. Past it, a wire hangs down from the joists. To the left, a fat flex duct fills the gap like a sleeping python.",
 choices:[{label:"Under the sewer pipe and around the hanging wire, never touching it. Call the wire up to Pete",next:"e6_06",effects:{P:8,T:-3},setFlags:["safeRoute","wireReported"],correct:true,tip:"wiresE6",note:"Pete kills that circuit at the breaker, tags it, and writes \"electrician\" on Mr. Odell's list. \"Good eyes, Youngster.\""},
          {label:"Squeeze past the duct",next:"e6_06",effects:{P:16,T:-4,R:-2},setFlags:["ductRoute"],note:"You and the duct get very close. Insulation ends up in places insulation shouldn't be, and you never get a good look at the wire. Pete: \"Hector's gonna hear about that duct.\""},
          {label:"Duck straight through where the wires hang",next:"e6_05b",effects:{P:4,T:2},note:"Shortest way. Shortest isn't the same as best."}]},
e6_05b:{who:"Under the house",bg:"crawl_route",drift:true,onEnter:["daleNote2"],text:"A splice hangs open at head height, its tape unraveling like a party streamer. On a nail next to it: a roll of electrical tape and a note. \"TAPE IT. —D.\"",
 choices:[{label:"Freeze. Don't touch it. Back off, go around, call it up",next:"e6_06",effects:{R:4,T:-5},setFlags:["wireReported"],correct:true,tip:"wiresE6",note:"Pete kills that circuit, tags it, and adds \"electrician\" to the list. \"That's the right freeze.\""},
          {label:"Scoot under it \"real careful\"",next:"e6_06",effects:{R:-6,T:2},setFlags:["wireIgnored"],tip:"wiresE6",note:"Pete, through the floor: \"Did you just scoot?\" Nobody reported that splice."},
          {label:"Do what the note says: TAPE IT",next:"e6_06",effects:{R:-8},setFlags:["wireReported"],hack:true,tip:"wiresE6",hackNote:"Your hand drifts toward the tape. Pete, through the floor: \"HANDS DOWN.\" Hands go down. Pete kills the circuit anyway and adds \"electrician\" to the list."}]},
e6_06:{who:"Halfway",bg:"crawl_dirt",drift:true,onEnter:["daleNote3"],text:"Halfway. A possum sits on a pier block. Not hostile. Judging. A gray plastic water line runs along a joist, with lettering printed on it. Taped to the line: Dale's note. \"ORANGEBURG = BAD. CUT IT OUT WHILE UR DOWN THERE.\"",
 choices:[{label:"Read the lettering by headlamp and call it up",next:"e6_07",effects:{T:-2,R:2},setFlags:["orangeburgSeen"],requires:{flags:["headlamp"]},lockHint:"too dark to read",note:"\""+OB_LABEL+".\" Pete, through the floor: \"Old gray water line. The real Orangeburg was black sewer pipe, and that plant closed in the early seventies. Somebody reused the name. Leave it. We weren't sent for it.\""},
          {label:"Keep crawling. The possum respects your focus",next:"e6_07",effects:{T:2},note:"The possum blinks. Slowly. You'll take it."},
          {label:"Do what Dale's note says: cut it out while you're down there",next:"e6_07",effects:{R:-8,T:-3},hack:true,tip:"liveLineE6",hackNote:"The saw comes out. Pete: \"That's a live water line. You don't cut a pipe you weren't sent to cut.\" The saw goes away."}]},
e6_07:{who:"Under the tub",bg:"crawl_joists",drift:true,onEnter:["hs2"],text:"Under the tub. You reach up into the joists. A stalactite of hair hangs off the cracked shoe. Pete's eye appears in the drain hole: \"Hey.\" Then: \"This is as far down as I go now. Houses settle.\" Mr. Odell, from the hall: \"It's just hair, right?\" It is not just hair.",
 choices:[{label:"Bucket under the trap before anything gets loosened",next:"e6_08",effects:{P:3,T:-2},setFlags:["bucket"],correct:true,tip:"trapWaterE6",note:"The trap lets go into the bucket. Thirty years of hair go with it. Into the bucket. Not you."},
          {label:"Just crack it loose",next:"e6_08",effects:{P:15,T:2},alt:{if:{flags:["coveralls"]},addEffects:{P:-7},note:"Trap water and thirty years of hair go straight down your sleeve. The coveralls take most of it. Most."},tip:"trapWaterE6",note:"Trap water and thirty years of hair go straight down your sleeve. All the way down."}]},
e6_08:{who:"Under the tub",bg:"crawl_joists",drift:true,onEnter:["daleNote4"],text:"The old threaded drain shoe and its stub have to go. Pete marks the cut through the hole with a pencil on a string. Wedged in the joist: Dale's rubber coupling, a hose clamp and a note. \"SLIP IT ON. —D.\"",
 choices:[{label:"Cut square at Pete's mark with the PlumbPetin saw, then deburr",next:"e6_09",effects:{T:-3,R:3},setFlags:["cutSquare"],correct:true,tip:"squareCutE6",note:"Square, clean, deburred. Pete hears it through the floor: \"That's a cut.\""},
          {label:"\"Close enough\"",next:"e6_09",effects:{T:-5,R:-3,P:3},setFlags:["recut"],tip:"squareCutE6",note:"Pete hears the angle through the floor. \"Square it up.\" You recut it square. Twice the dust."},
          {label:"Do what Dale did: rubber coupling and hose clamp over the crack",next:"e6_09",effects:{R:-8,T:-1},setFlags:["cutSquare"],hack:true,tip:"slipJointE6",hackNote:"Pete: \"No.\" Just that. You cut it square anyway."}]},
e6_09:{who:"Under the tub",bg:"crawl_joists",drift:true,text:"The male threads are on the drain flange, which screws down into the new shoe, so the sealant goes on Pete's side, up top. The kit bucket is down here with you. With the old shoe out, the drain hole is open, and Pete's hand comes down through it like a claw machine: \"Send me the sealant, Youngster.\"",
 choices:[{label:"Pass up the PTFE tape",next:"e6_10",effects:{T:-2,R:3},setFlags:["sealOK","sealFirstTry"],correct:true,tip:"sealantE6",note:"Pete wraps the flange threads. \"Right one.\""},
          {label:"Pass up the thread sealant rated for plastic",next:"e6_10",effects:{T:-2,R:3},setFlags:["sealOK","sealFirstTry"],correct:true,tip:"sealantE6",note:"Pete reads the label. \"Rated for plastic. Right one.\""},
          {label:"Pass up the van's old tube of metal pipe dope",next:"e6_10",effects:{T:-4,R:-4},setFlags:["sealOK"],tip:"sealantE6",note:"Pete reads it. \"This is for metal. Shoe's PVC.\" It comes back down. You send the tape."},
          {label:"Pass up tape and paste \"for luck\"",next:"e6_10",effects:{T:-3,R:-4},setFlags:["sealOK"],tip:"sealantE6",note:"Pete: \"Never both.\" One comes back down."},
          {label:"Pass up nothing: \"the putty's got it\"",next:"e6_10",effects:{T:-5,R:-3},setFlags:["sealOK"],tip:"sealantE6",note:"Pete: \"Putty goes under the flange. Threads still get sealed.\" He waits. You send the tape."}]},
e6_10:{who:"Under the tub",bg:"crawl_joists",drift:true,text:"Your side: the new shoe with its rubber gasket goes up through the floor hole, gasket flat against the tub's underside. Pete's side: a fresh putty ring under the flange, then he threads it down into the shoe. \"Hold it still, Youngster. Still like a photograph.\"",
 choices:[{label:"Two hands, headlamp on the hole, gasket flat, hold square until Pete says \"snug\"",next:"e6_11",effects:{T:-3,R:4},setFlags:["straightHold"],requires:{flags:["headlamp"]},lockHint:"needs a headlamp",correct:true,note:"\"Snug.\" Pete sounds almost proud. Almost."},
          {label:"One hand, phone light in your teeth",next:"e6_11",setFlags:["crooked"],requires:{flags:["noHeadlamp"]},lockHint:"you've got a headlamp",tip:"holdE6",note:"One hand isn't enough hands. The shoe goes up a little crooked."},
          {label:"Ask for light. Pete drops his penlight down the drain hole",next:"e6_11",effects:{T:-5,R:-2},setFlags:["straightHold"],requires:{flags:["noHeadlamp"]},lockHint:"you've got a headlamp",note:"It lands in your collar. Then two hands, square. \"Snug.\""},
          {label:"Sir Pinchy (or a cousin) crosses the joist an inch from your thumb. Swat at it",next:"e6_11",effects:{P:6,T:-6,R:-3},setFlags:["straightHold","pinchy10"],showIf:{flags:["headlamp"]},tip:"holdE6",note:"You let go. The shoe drops in the dirt. The scorpion is fine. You redo it, two hands, square, by headlamp."},
          {label:"Sir Pinchy (or a cousin) crosses the joist an inch from your thumb. Swat at it",next:"e6_11",effects:{P:6,T:-6,R:-3},setFlags:["crooked","pinchy10"],showIf:{flags:["noHeadlamp"]},tip:"holdE6",note:"You let go. The shoe drops in the dirt. The scorpion is fine. You redo it by phone light, and it goes up crooked."},
          {label:"\"Help\" by turning the shoe while Pete threads it",next:"e6_11",effects:{R:-4},setFlags:["crooked"],tip:"holdE6",note:"The opposite way, as always. Cross-thread. Pete, very calmly: \"Youngster.\""},
          {label:"Shove it up fast: \"the gasket'll sort itself out\"",next:"e6_11",effects:{T:2},setFlags:["crooked","gasketRolled"],tip:"holdE6",note:"The gasket does not sort itself out. It rolls."}]},
e6_11:{who:"Under the tub",bg:"crawl_joists",drift:true,text:"Test. Pete fills the tub to the overflow and pulls the stopper. You're under it with the light on the joint.",
 choices:[{label:"Dry paper towel on the shoe, the overflow and the trap. Watch a full fill and drain",next:"e6_12",effects:{T:-4,P:2},setFlags:["tested"],correct:true,tip:"testRunE6",note:"The towel stays dry. Every joint. Pete: \"Dry?\" You: \"Dry.\""},
          {label:"Mr. Odell runs his evening bath while you watch every joint",next:"e6_11b",effects:{T:2,P:4},setFlags:["tested"],correct:true,tip:"testRunE6",note:"He sings. It's a full fill and drain, and you watch every joint through two verses."},
          {label:"\"Looks dry from here,\" from six feet away",next:"e6_12",effects:{T:3},tip:"testRunE6",note:"It does look dry. From six feet."},
          {label:"Dale's note on a pier: \"IF IT WAS GONNA LEAK IT'D HAVE LEAKED\"",next:"e6_12",effects:{T:4,R:-8},setFlags:["daleNote5"],showIf:{dalehacks:">=1"},hack:true,tip:"testRunE6",hackNote:"Pete: \"That's not a test. That's a horoscope.\""}]},
e6_11b:{who:"Mr. Odell's bath",bg:"tub",panelOnly:true,panelStage:true,next:"e6_12",text:"Upstairs, Mr. Odell fills the tub to the overflow and gets in. He sings. Down here you watch the shoe, the gasket and the trap through a full fill and drain, and two verses. Not a drop."},// picture panel only: no decision, no meters
e6_12:{who:"The crawl back",bg:"crawl_route",drift:true,onEnter:["hs3"],text:"The crawl back: the whole length of the house, catty-corner, filthy. The possum has moved onto your route. Pete, through the floor, somewhere behind you: \"Take your time. Houses settle.\"",
 choices:[{label:"Same route back, and pack out the old drain and trash",next:"e6_13",effects:{P:8,T:-4,R:4},setFlags:["packedOut"],correct:true,note:"Leave nothing under a house but the house."},
          {label:"Belly-slide through the wet spot under the tub because it's \"faster\"",next:"e6_13",effects:{P:26,T:3},note:"It is faster. You are now part of the wet spot."},
          {label:"\"Come back the way you came\": go the other way",next:"e6_13",effects:{P:14,T:-8},note:"Opposite, as always. Dead end. Possum. Turn around."}]},
e6_13:{who:"The hatch",bg:"hatch_closet",onEnter:["hs4"],resolve:true,text:ODELL+" Pete is waiting at the hatch with a contractor bag. Mr. Odell holds his own bag out at arm's length: \"Son, you are not walking on my carpet.\" Pete looks at the hatch. \"Hatch got smaller since this morning.\" Mr. Odell: \"Houses settle.\" Pete: \"That's what I said.\"",
 choices:[{label:"Coveralls off into the bag, right at the hatch",next:"resolve",effects:{R:3,T:5,P:-20},setFlags:["clean"],requires:{flags:["coveralls"]},lockHint:"no coveralls",correct:true,note:"Underneath, you're almost a person."},
          {label:"Ask for the hose at the hose bib by the back steps",next:"resolve",effects:{T:2,P:-30},setFlags:["clean","hosed"],correct:true,note:"Mr. Odell hoses you off by the back steps like a muddy dog. You both enjoy it more than you should."},
          {label:"Walk straight through the house to report to Pete",next:"resolve",effects:{T:-15,R:-5},note:"You leave a trail. Mr. Odell watches it happen to his carpet."}]}
},
endings:{
e6_endDale:{end:true,card:"card_endDaleE6.png",cardX:53,scoreMult:0.5,tag:"Dale's Glob",hackRecap:true,text:"Silicone, tape, a rubber coupling and a hose clamp. The tub drains straight into the crawlspace. The possum now has a pool. Dale texts a thumbs-up. Tomorrow Pete sends you back under to pull every bit of it out and do it right, and he stays on his knees at that tub the whole time, on his own time.",endTip:"A hack hides a leak. It doesn't fix it. Call a licensed plumber.",whyLicensed:WHY},
e6_endMud:{end:true,card:"card_endMudE6.png",cardX:53,fail:true,scoreMult:0.5,tag:"Mud Man",text:"You stop being a person and become a crawlspace feature. The possum accepts you. Pete, at the hatch, one shoulder in: \"Come on out, Youngster. I'd come get you, but, you know. Houses settle.\" Mr. Odell lays a tarp from the hatch to the back door.",endTip:"Dress for the crawlspace and take the clean way. Call a licensed plumber.",whyLicensed:WHY},
e6_endRound2:{end:true,card:"card_endRound2E6.png",cardX:53,good:true,tag:"Round Two",text:"The paper towel turns gray. Drip. Drip. The gasket's pinched where the shoe went up crooked. Pete, through the hole: \"Well. Back under, Youngster.\" At least you caught it before Mr. Odell's next bath did.",
 variants:[{if:{flags:["gasketRolled"]},text:"The paper towel turns gray. Drip. Drip. The gasket rolled when the shoe went up fast. Pete, through the hole: \"Well. Back under, Youngster. Slow this time.\""}],
 endTip:"Hold it straight, gasket flat, and test it. Call a licensed plumber.",whyLicensed:WHY},
e6_endWeep:{end:true,card:"card_endWeepE6.png",cardX:53,good:true,tag:"Weep Hole",text:"It looked fine. A week later Mr. Odell calls: there's a damp spot under the house, and a smell. Nobody watched it drain. Pete: \"Tomorrow we do it right, Youngster.\"",endTip:"Watch it drain from below before you call it done. Call a licensed plumber.",whyLicensed:WHY},
e6_endTowel:{end:true,card:"card_endTowelE6.png",cardX:53,good:true,tag:"Towel Line",text:"The drain works. You do not. Mr. Odell lays a line of old towels from the hatch to the truck, and you ride home on a tarp in the back of the van.",
 variants:[{if:{notFlags:["tested"]},text:"The drain probably works. Nobody watched it drain. Mr. Odell lays a line of old towels from the hatch to the truck, and you ride home on a tarp. Pete: \"We come back Thursday and watch it drain.\""},
  {if:{flags:["wireIgnored"]},text:"The drain works. The splice you scooted under is still hanging there, and now Pete has to send the electrician in blind. Mr. Odell lays a line of old towels from the hatch to the truck. Pete: \"Next wire, you call it up.\""}],
 endTip:"Clean crawl, tested drain, every wire reported. Call a licensed plumber.",whyLicensed:WHY},
e6_endCatty:{end:true,card:"card_endCattyE6.png",cardX:53,good:true,tag:"Catty-Corner",text:"Drain's tight, the tub drains, and the whole house smells like a crawlspace for exactly one minute. Mr. Odell pays and asks if the possum is included. Pete: \"Good crawl. I'll supervise the next one too.\"",endTip:"Gasket flat, shoe straight, tested from below. Call a licensed plumber.",whyLicensed:WHY},
e6_endRinse:{end:true,bonus:true,card:"card_endRinseE6.png",cardX:53,good:true,tag:"Rinse Cycle",text:"Every call by the book: the wire reported, the right sealant first try, a straight hold, the test watched from below, and the Orangeburg line read and left alone. Mr. Odell hoses you off by the back steps like a muddy dog, then hands you a sweet tea on the porch and says the gray line \"came with the house.\" Pete, wiping his knees: \"Good hold, Youngster.\" His invoice has one extra line: \"Trauma fee: waived. Possum's idea.\"",endTip:"Do every step right, even the ones nobody sees. Call a licensed plumber.",whyLicensed:WHY}
}
});
})();
