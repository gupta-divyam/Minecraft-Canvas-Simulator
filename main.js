var canvas= new fabric.Canvas("myCanvas");

blockHi=30;
blockW=30;

playerX=10
playerY=10
var player_object ="";
var block_object="";
function player_update(){
    fabric.Image.fromURL("player.png", function(Img){
        player_object= Img;

        player_object.scaleToWidth(150)
        player_object.scaleToHeight(140)
        player_object.set({
           top:playerY,
           left: playerX 
        })
        canvas.add(player_object)
    })
}
function new_block(block_img){
fabric.Image.fromURL(block_img, function(Img){
    block_object= Img;

    block_object.scaleToWidth(blockW)
    block_object.scaleToHeight(blockHi)
    block_object.set({
        top:playerY,
        left: playerX
    })
    canvas.add(block_object)
})
}
window.addEventListener("keydown", my_keydown)
function my_keydown(e){
    keypressed= e.keyCode
    console.log(keypressed)
    if(e.shiftKey== true && keypressed== 80 ){
       console.log("shift+p") 
       blockHi+= 10
       blockW += 10
       document.getElementById("currenthi").innerHTML=blockHi
       document.getElementById("currentw").innerHTML=blockW
    }
    if(e.shiftKey== true && keypressed== 77 ){
        console.log("shift+m") 
        blockHi-= 10
        blockW -= 10
        document.getElementById("currenthi").innerHTML=blockHi
        document.getElementById("currentw").innerHTML=blockW
     }
     if(keypressed == '38')
		{
			up();
			console.log("up");
		}
	
		if(keypressed == '40')
		{
			down();
			console.log("down");
		}
		
		if(keypressed == '37')
		{
			left();
			console.log("left");
		}
	
		if(keypressed == '39')
		{
			right();
			console.log("right");
		}
        if(keypressed == '87'){
            new_block("wall.jpg")
        }
        if(keypressed == '71'){
            new_block("ground.png")
        }
        if(keypressed == '76'){
            new_block("light_green.png")
        }
        if(keypressed == '46'){
            new_block("images.jpg")
        }
        if(keypressed == '84'){
            new_block("trunk.png")
        }
        if(keypressed == '82'){
            new_block("roof.jpg")
        }
        if(keypressed == '89'){
            new_block("yellow_wall.png")
        }
        if(keypressed == '68'){
            new_block("dark_green.png")
        }
        if(keypressed == '85'){
            new_block("unique.png")
        }
        if(keypressed == '67'){
            new_block("cloud.jpg")
        }
}
function up(){
    if( playerY > 0){
        playerY -= blockW
        canvas.remove(player_object)
        player_update()
    }
}
function down(){
    if(playerY < 400){
        playerY += blockW
        canvas.remove(player_object)
        player_update()
    }
}
function right(){
    if(playerX < 700){
        playerX += blockW
        canvas.remove(player_object)
        player_update()
    }
}
function left(){
    if( playerX > 0){
        playerX -= blockW
        canvas.remove(player_object)
        player_update()
    }
}
