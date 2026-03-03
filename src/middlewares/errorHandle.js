const errorHandle = (err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({status:500, message:"some thing went wrong", error:err.message})
};

export default errorHandle;