const c1 = console.log
const spinner = document.getElementById('spinner')

function fetchProductId(){
    spinner.classList.remove('d-none')
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let success = Math.random() > .5
            if(success){
                let res = 'Product ID is fetched Successfully'
                resolve(res)
            }else{
                let err = `Something went wrong while fetching product id`
                reject(err)
            }
        }, 900);
    })
}

function fetchProductDetails(){
    spinner.classList.remove('d-none')
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let success = Math.random() > .5
            if(success){
                let res = 'Product Details are fetched Successfully'
                resolve(res)
            }else{
                let err = `Something went wrong while fetching product Deatils`
                reject(err)
            }
        }, 900);
    })
}

function fetchProductReview(){
    spinner.classList.remove('d-none')
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let success = Math.random() > .5
            if(success){
                let res = 'Product Reviews are fetched Successfully'
                resolve(res)
            }else{
                let err = `Something went wrong while fetching product Reviews`
                reject(err)
            }
        }, 900);
    })
}


fetchProductId()
.then(res=>{
    Swal.fire({
        title : res,
        icon : 'success',
        timer : 300
    })
    c1(res)
    return fetchProductDetails()
})

.then(res=>{
    Swal.fire({
        title : res,
        icon : 'success',
        timer : 300
    })
    c1(res)
    return fetchProductReview()
})

.then(res=>{
    Swal.fire({
        title : res,
        icon : 'success',
        timer : 300
    })
})
.catch(err=>{
        Swal.fire({
        title : err,
        icon : 'error',
        timer : 300
    })
    c1(err)
    })
    .finally(()=>{
        spinner.classList.add('d-none')
        
    })
    