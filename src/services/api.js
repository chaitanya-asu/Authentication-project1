import axios from "axios"

let URL = "http://localhost:5001/details";

class APIServices{
    getAllRecords(){
        return axios.get(URL)
    }
    createRecord(record){
        return axios.post(URL,record)
    }
}

const apiServices = new APIServices();
export default apiServices;