const DB = require("./db.json");

const getRecordForWokout = (workoutId) =>{
    try{
        const record = DB.records.filter((record)=> record.workout === workoutId);
        console.log("record from DB : "+record);
        if(!record){
            throw{
                status: 400,
                message: `Can't find workout with the id '${workoutId}'`
            };
        }
        return record;
    }catch(error){
        throw {status: error?.status || 500, message: error?.message || error};
    }
};

module.exports = {getRecordForWokout};