let players=["Nguyễn A","Trần B","Phạm Văn C"];
let shortest=players[0];
for(let i=1;i<players.length;i++){
    if(players[i].length<shortest.length){
        shortest=players[i];
    }
}
console.log("Tên ngắn nhất:",shortest);