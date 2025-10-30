const recordService = require("../services/recordService");

const getRecordsForWorkout = (req,res)=>{
    const{
            params : {workoutId},
        } = req;
        if(!workoutId){
            res
                .status(400)
                .send({
                    status: "FAILED",
                    data: {error: "Parameter ': workouId' cannot be empty"}
                })
        }
        try{
            const workout = recordService.getRecordsForWorkout(workoutId);
            res.send({status: "OK", data: workout});
        }
        catch(error){
            res.
                status(error?.status || 500)
                .send({
                    status: "FAILED",
                    data : {error: error?.message || error}
                })
        }
}

module.exports = {
    getRecordsForWorkout
};