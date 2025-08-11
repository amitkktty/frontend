export const ApiUrl = "http://127.0.0.1:8000/api/";
export const uploadUrl = 'http://127.0.0.1:8000/uploads/products/';
export const adminToken = ()=>{

    const data = localStorage.getItem('adminInfo')
    const adminData = JSON.parse(data)
    return adminData.token;
}