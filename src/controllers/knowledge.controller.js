export const uploadDocument = (req, res) =>  {

    if(!req.file) {
        return res.status(400).json({
            success : false,
            message : "Please upload documnent"
        })
    }
    
        return res.status(201).json({
            success : true,
            message : "Document uploaded successfully",
            document : {
                originalName : req.file.originalName,
                fileName : req.file.fileName,
                size : req.file.size,
                path : req.file.path

            }
        })
    

}