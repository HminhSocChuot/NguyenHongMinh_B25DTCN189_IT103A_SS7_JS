let names=["An","Nguyễn Văn Bình","Cường"];
let longest=names[0];
for(let i=1;i<names.length;i++){
    if(names[i].length>longest.length){
        longest=names[i];
    }
}
console.log("Tên dài nhất:",longest);