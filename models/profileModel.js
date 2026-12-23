let profiles=[];
let nextID=1;

function getAll(){
    return profiles;
}
function getByID(id){
    return profiles.find((item)=>item.id===id);
}
function create(data){
    const profile={
        id:nextID,
        name:data.name,
        email:data.email,
        title:data.title,
        bio:data.bio
    };
    nextID++;
    profiles.push(profile);
    return profile;
}
function update(id,data){
    const profile=getByID(id);
    if(!profile){
        return null;
    }
    profile.name=data.name;
    profile.email=data.email;
    profile.title=data.title;
    profile.bio=data.bio;
    return profile;
}
function remove(id,data){
    const index=profiles.findIndex((item)=>item.id===id);
    if(index===-1){
        return false;
    }
    profiles.splice(index,1);
    return true;
}
module.exports={getAll,getByID,create,update,remove};