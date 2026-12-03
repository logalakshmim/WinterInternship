const uploadToCloudinary=(fileBuffer)=>{
    return new Promise((resolve,reject)=>{
        const stream=cloudinary.uploader.upload_stream(
            {
                folder:"pulse-works",
                resource_type:"image",
            },
            (error,result)=>{
                if(error){
                    reject(error);
                }
                    resolve(result);
            }
        );
        streamifier.createReadStream(fileBuffer).pipe(stream);
    })
}