let team = [{id:"A1",name:"Nam"},{id:"A2",name:"Long"}];
let id = prompt("Nhập mã cần sửa:");
for (let i=0;i<team.length;i++){
    if(team[i].id===id){
        team[i].name=prompt("Tên mới:");
        console.log("Đã cập nhật");
    }
}
console.log(team);