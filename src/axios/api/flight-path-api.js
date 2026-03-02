import {baseURLs, http} from "../http-config";
export const imageComposeApi = (params) => {
    return http.get('/compose_one',params,'imgApi').then(response=>{
        console.log(response.data)
        return baseURLs.imgApi+'/predict_preview/'+response.data+'?rand='+Math.floor(Math.random() * 100) + 1
    })
}
