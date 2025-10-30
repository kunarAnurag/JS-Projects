const Record = require("../database/Record");

const getRecordsForWorkout = (workoutId)=>{
    try{
        const record = Record.getRecordForWokout(workoutId);
        return record;
    }catch(error){
        throw error;
    }
}

module.exports = {getRecordsForWorkout};