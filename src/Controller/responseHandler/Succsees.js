const sucsessRes = (statusCode,status,message,data=[],token="JWT",res)=>{
  return  res.status(statusCode).json({ 
      message:message,
      data:data,
      status:status,
        token:token
    })
}

export {sucsessRes}