async function setup() {
  
  createCanvas(550,447)
  
  movement_sin = 0
  
  // First, the general character coordinates
  character_x = 200
  character_y = 108
  // Then, leg coordinates
  xsans_legs = character_x
  ysans_legs = character_y
  // Then torso coordinates
  xsans_torso = character_x -6
  ysans_torso = character_y - 50
  // Finally head coordinates
  xsans_head = character_x -6
  ysans_head = character_y - 103
  // NEW: Soul coordinates
  xsoul = 275
  ysoul = 275
  
  // Now time to print all three parts (leg-torso-head)
  sans_legs =await loadImage("pixil-frame-2 (1).png")
  sans_torso =await loadImage("pixil-frame-1 (1).png")
  sans_head =await loadImage("pixil-frame-0 (42).png")
  player_soul =await loadImage("Player soul.png")

  // Bigass block of decision buttons
  atk_off =await loadImage("FIGHT-1.png")
  atk_on =await loadImage("FIGHT1.png")
  act_off =await loadImage("ACT.png")
  act_on =await loadImage("ACT1.png")
  item_off =await loadImage("ITEM.png")
  item_on =await loadImage("ITEM1.png")
  mercy_off =await loadImage("MERCY.png")
  mercy_on =await loadImage("MERCY1.png")
  stats_ui =await loadImage("Barra_stats.png") 
  // NEW: Box coordinates
  xbox = 40
  ybox = 215
  
  boxwidth = 560 - ( xbox * 2 ) // The width that shows up on screen
  boxlenght = 130 // The lenght that shows up on screen
  
  boxREALwidth1 = xbox + 10 // The ACTUAL width the box has
  boxREALwidth2 = 540 - ( xbox * 2 ) - 5
  boxREALlenght1 = 130 // The ACTUAL lenght the box has
  boxREALlenght2 = 120

  // NEW: Button coordinates
  x_button = 7
  y_button = 377

  // NEW: Button state (ON = 1/OFF = 0) + Turn_mode (MINE = 1/SANS = 0)
  atk_state = 0
  act_state = 0
  item_state = 0
  mercy_state = 0
  turn_mode = 0
  hp = 92
}

function draw() {
  // First, let's draw the black square (the bg)
  fill( 0, 0, 0)
  rect( 0, 0, 600, 600)
  // Then, we'll print all 3 Sans' body parts
  
  // 1. Calculamos la inclinación sincronizada con el torso 

  push()
  
  let leg_skewx = -(cos(movement_sin * 0.06) * -(0.10))
  let leg_skewy = 1 + (cos(movement_sin * 0.07) * 0.04)
  let altura_suelas = 101 
  
  translate(xsans_legs + 70, ysans_legs + altura_suelas)
  scale(1, leg_skewy)
  shearX(leg_skewx)
  
  image(sans_legs, -70, -altura_suelas, 140, 140)
  
  pop()
  
  // Ahora las cosas q no se deforman
  image(sans_torso, xsans_torso, ysans_torso, 140, 140)
  image(sans_head, xsans_head, ysans_head, 140, 140)

  if(atk_state == 0){
    image(atk_off, x_button, y_button, 128.8, 58.8)
  } else {
    image(atk_on, x_button, y_button, 128.8, 58.8)
  }
  if(act_state == 0){
    image(act_off, x_button + 135, y_button, 128.8, 58.8)
  } else {
    image(act_on, x_button + 135, y_button, 128.8, 58.8)
  }
  if(item_state == 0){
    image(item_off, x_button + 270, y_button, 128.8, 58.8)    
  } else {
    image(item_on, x_button + 270, y_button, 128.8, 58.8)
  }
  if(mercy_state == 0){
    image(mercy_off, x_button + 405, y_button, 128.8, 58.8)
  } else {
    image(mercy_on, x_button + 405, y_button, 128.8, 58.8)
  }

  stroke(255,0,0)
  fill(255,0,0)
  rect( 242, 354, 125, 20)
  stroke(255,251,0)
  fill(255,251,0)
  rect( 242, 354, hp*1.162, 20)
  image(stats_ui, 26, 352, 360, 26) // This is the text ui (chara lv)
  textSize(20)
  stroke(0,0,0)
  fill(255,255,255)
  text((hp + " / 92"),392, 371 )

  stroke(0,0,0)
  fill(255, 255, 255)
  rect(xbox, ybox, boxwidth, boxlenght)
  fill(0,0,0)
  rect(xbox+6, ybox+6, boxwidth-12, boxlenght-12) //Para aumentar grosor: Aumentar 1,2/disminuir 3,4 (partes iguales)
  
  image(player_soul, xsoul, ysoul, 14, 14 )
  
  // Finally, we'll make head/torso move like he's dancing! (Undertale style)
  xsans_torso = xsans_torso + ((sin(movement_sin*0.06))*0.29)
  ysans_torso = ysans_torso + ((sin(movement_sin*0.07))*0.19)
  xsans_head = xsans_head + ((sin(movement_sin*0.06))*0.41)
  ysans_head = ysans_head + ((sin(movement_sin*0.07))*0.31)
  // To move, we need a variable that keeps adding up! (sin = waving movement)
  movement_sin = movement_sin + 1
  
//----------------------------------------------------------------------------------------

  if(keyIsDown("y")){
    hp = hp-1
  }
  if(keyIsDown("t")){
    hp = hp+1
  }
  // Now let's make the player's movement!
  fill(255, 255, 255);  
  stroke(0,0,0)
  textSize(15); 
  // NOW WIDTH
  text("The real box\nwidth (from left to right) is:", 20, 30); 
  text(boxREALwidth1, 20, 70);
  text(boxREALwidth2, 80, 70);
  text("The box width that shows\nup (from left to right) is:", 20, 110); 
  text(boxwidth, 20, 150);
  // NOW LENGHT
  text("The real box\nlenght (from bottom-up) is:", 20, 190); 
  text(boxREALlenght1, 20, 230);
  text(boxREALlenght2, 80, 230);
  text("The box lenght that shows\nup (from bottom-up) is:", 20, 270); 
  text(boxlenght, 20, 310); 
  
  if(keyIsDown("ArrowRight")){
    xsoul = xsoul + 2
    if(xsoul > boxREALwidth2+40){
      xsoul = xsoul - 2
    }
  }
  if(keyIsDown("ArrowLeft")){
    xsoul = xsoul - 2
    if(xsoul< boxREALwidth1){
      xsoul = xsoul + 2
    }
  }
  if(keyIsDown("ArrowUp")){
    ysoul = ysoul - 2
    if(ysoul < boxREALlenght1 +93){
      ysoul = ysoul + 2
    }
  }
   if(keyIsDown("ArrowDown")){
    ysoul = ysoul + 2
    if(ysoul > boxREALlenght2 +203){
      ysoul = ysoul - 2
    }
  }

  
  
  //Primero para x
  
  if(keyIsDown("1")){
    xbox = xbox + 2
    boxwidth = boxwidth - 2
    boxREALwidth1 = boxREALwidth1 + 2
  }  
  if(keyIsDown("q")){
    xbox = xbox - 2
    boxwidth = boxwidth + 2
    boxREALwidth1 = boxREALwidth1 - 2
    
  }
  if(keyIsDown("2")){
    boxwidth = boxwidth +2
    boxREALwidth2 = boxREALwidth2 +2
  }
  if(keyIsDown("w")){
    boxwidth = boxwidth -2
    boxREALwidth2 = boxREALwidth2 -2
  }
  

  //Ahora para y
  
  if(keyIsDown("3")){
    ybox = ybox + 2
    boxlenght = boxlenght - 2
    boxREALlenght1 = boxREALlenght1 + 2
  }  
  if(keyIsDown("e")){
    ybox = ybox - 2
    boxlenght = boxlenght + 2
    boxREALlenght1 = boxREALlenght1 - 2
  }
  if(keyIsDown("4")){
    boxlenght = boxlenght + 2
    boxREALlenght2 = boxREALlenght2 + 2
  }
  if(keyIsDown("r")){
    boxlenght = boxlenght - 2
    boxREALlenght2 = boxREALlenght2 - 2
  }
  if(xsoul > boxREALwidth2+40){
    xsoul = xsoul - 2
  }
  if(xsoul< boxREALwidth1){
    xsoul = xsoul + 2
  }
  if(ysoul < boxREALlenght1 +93){
    ysoul = ysoul + 2
  }
   if(ysoul > boxREALlenght2 +203){
    ysoul = ysoul - 2
  }
}